import { useSyncExternalStore } from "react";

// One shared player for the whole page, so only one clip plays at a time.
// Playback uses a 30-second preview clip.
const CLIP_MS = 30_000;

export type PlayableSong = {
  id: string;
  name?: string;
  artists?: string;
  previewUrl?: string;
  audioUrl?: string;
};

type Snapshot = {
  trackId: string | null;
  playing: boolean;
  currentSec: number;
};

let snapshot: Snapshot = { trackId: null, playing: false, currentSec: 0 };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const audio = typeof Audio !== "undefined" ? new Audio() : null;
let audioStop: number | null = null;
let ignoreAudioPause = false;
let playToken = 0;

if (audio) {
  document
    .querySelectorAll("audio[data-song-preview]")
    .forEach((el) => el.remove());
  audio.preload = "auto";
  audio.dataset.songPreview = "true";
  audio.setAttribute("playsinline", "true");
  audio.style.display = "none";
  document.body.appendChild(audio);
}

const setSnapshot = (next: Snapshot) => {
  snapshot = next;
  emit();
};

const stopAudio = () => {
  if (audioStop) {
    window.clearTimeout(audioStop);
    audioStop = null;
  }
  if (!audio) return;
  ignoreAudioPause = true;
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  ignoreAudioPause = false;
};

const playPreview = (url: string, startSec = 0) => {
  if (!audio) return;
  const token = playToken;
  stopAudio();
  audio.src = url;
  const begin = () => {
    if (token !== playToken) return;
    const canSeek = Number.isFinite(audio.duration) && audio.duration > 35;
    audio.currentTime = canSeek ? Math.max(0, startSec) : 0;
    audio.play().catch(() => {
      setSnapshot({ ...snapshot, playing: false });
    });
    audioStop = window.setTimeout(() => {
      audio.pause();
      setSnapshot({
        ...snapshot,
        playing: false,
        currentSec: audio.currentTime,
      });
    }, CLIP_MS);
  };
  if (audio.readyState >= 1) begin();
  else audio.addEventListener("loadedmetadata", begin, { once: true });
};

const resolveAudioUrl = async (song: PlayableSong) => {
  if (song.audioUrl) return song.audioUrl;
  if (song.name) {
    const artist = song.artists?.split(",")[0]?.trim() || "";
    const term = `${song.name} ${artist}`.trim();
    try {
      const res = await fetch(
        `https://api.audius.co/v1/tracks/search?query=${encodeURIComponent(term)}&limit=5`,
      );
      if (res.ok) {
        const data = await res.json();
        const wantName = normalize(song.name);
        const wantArtist = normalize(artist);
        const match = (data.data || []).find((track: any) => {
          const trackName = normalize(track.title || "");
          const trackArtist = normalize(track.user?.name || "");
          const nameOk =
            trackName === wantName ||
            trackName.startsWith(wantName) ||
            wantName.startsWith(trackName);
          const artistOk =
            !wantArtist ||
            trackArtist.includes(wantArtist) ||
            wantArtist.includes(trackArtist);
          return nameOk && artistOk && track.id;
        });
        if (match?.id) {
          song.audioUrl = `https://api.audius.co/v1/tracks/${match.id}/stream`;
          return song.audioUrl;
        }
      }
    } catch {
      // Fall back to the 30-second preview when a full track is unavailable.
    }
  }
  return song.previewUrl || (await resolvePreviewUrl(song));
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "");

export const resolvePreviewUrl = async (song: PlayableSong) => {
  if (song.previewUrl) return song.previewUrl;
  if (!song.name) return "";
  const artist = song.artists?.split(",")[0]?.trim() || "";
  const term = `${song.name} ${artist}`.trim();
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=8`,
    );
    if (!res.ok) return "";
    const data = await res.json();
    const wantName = normalize(song.name);
    const wantArtist = normalize(artist);
    const candidates = (data.results || []).filter((track: any) => {
      const trackArtist = normalize(track.artistName || "");
      const artistOk =
        !wantArtist ||
        trackArtist.includes(wantArtist) ||
        wantArtist.includes(trackArtist);
      return artistOk && track.previewUrl;
    });
    const exact = candidates.find(
      (track: any) => normalize(track.trackName || "") === wantName,
    );
    const close = candidates.find((track: any) => {
      const trackName = normalize(track.trackName || "");
      return trackName.startsWith(wantName) || wantName.startsWith(trackName);
    });
    song.previewUrl = exact?.previewUrl || close?.previewUrl || "";
    return song.previewUrl || "";
  } catch {
    return "";
  }
};

export const preloadSpotifyPlayer = () => {};

// Identifies the component that started the current clip.
let owner: string | null = null;

export const stopPlayback = () => {
  playToken += 1;
  owner = null;
  stopAudio();
  setSnapshot({ trackId: null, playing: false, currentSec: 0 });
};

export const stopOwnedPlayback = (id: string) => {
  if (owner === id) stopPlayback();
};

export const playClip = (
  song: PlayableSong | string,
  startSec = 0,
  ownerId?: string,
) => {
  const track = typeof song === "string" ? { id: song } : song;

  if (snapshot.trackId === track.id && snapshot.playing) {
    playToken += 1;
    owner = null;
    stopAudio();
    setSnapshot({ trackId: track.id, playing: false, currentSec: 0 });
    return;
  }

  owner = ownerId ?? null;
  const token = ++playToken;
  setSnapshot({ trackId: track.id, playing: true, currentSec: startSec });

  const start = async () => {
    const url = await resolveAudioUrl(track);
    if (token !== playToken) return;
    if (!url) {
      setSnapshot({ trackId: track.id, playing: false, currentSec: 0 });
      return;
    }
    playPreview(url, startSec);
  };

  start();
};

if (audio) {
  audio.addEventListener("ended", () => {
    setSnapshot({ ...snapshot, playing: false });
  });
  audio.addEventListener("timeupdate", () => {
    if (!snapshot.playing) return;
    setSnapshot({ ...snapshot, currentSec: audio.currentTime });
  });
  audio.addEventListener("pause", () => {
    if (ignoreAudioPause) return;
    if (snapshot.playing) setSnapshot({ ...snapshot, playing: false });
  });
}

export const useSpotifyPlayer = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => snapshot,
  );
