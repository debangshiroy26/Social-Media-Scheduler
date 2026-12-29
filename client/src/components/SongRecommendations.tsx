import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  BookmarkCheckIcon,
  BookmarkIcon,
  Loader2Icon,
  PauseIcon,
  PlayIcon,
  SearchIcon,
} from "lucide-react";
import api from "../api/axios";
import {
  playClip,
  preloadSpotifyPlayer,
  resolvePreviewUrl,
  stopOwnedPlayback,
  useSpotifyPlayer,
} from "../spotifyPlayer";

export type Song = {
  id: string;
  name: string;
  artists: string;
  album: string;
  image: string;
  url: string;
  durationMs: number;
  startSec?: number;
  previewUrl?: string;
  audioUrl?: string;
};

const CLIP = 30;

export const formatTime = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const peaksFor = (id: string, count: number) => {
  let hash = 2166136261;
  for (let i = 0; i < id.length; i++) {
    hash = Math.imul(hash ^ id.charCodeAt(i), 16777619);
  }
  return Array.from({ length: count }, (_, i) => {
    hash = Math.imul(hash ^ (i + 1), 16777619);
    const wave = 0.35 + ((hash >>> 0) % 65) / 100;
    return Math.min(1, wave);
  });
};

const markerStep = (duration: number) => {
  if (duration <= 45) return 5;
  if (duration <= 90) return 15;
  if (duration <= 180) return 15;
  if (duration <= 360) return 30;
  return 60;
};

const SongTrimmer = ({
  song,
  start,
  onChange,
}: {
  song: Song;
  start: number;
  onChange: (start: number) => void;
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { trackId, playing, currentSec } = useSpotifyPlayer();
  const duration = Math.max(CLIP, song.durationMs / 1000 || CLIP);
  const clip = Math.min(CLIP, duration);
  const maxStart = Math.max(0, duration - clip);
  const peaks = useMemo(() => peaksFor(song.id, 96), [song.id]);
  const step = markerStep(duration);
  const markers = [];
  for (let t = step; t < duration - step / 2; t += step) markers.push(t);

  const left = (start / duration) * 100;
  const width = (clip / duration) * 100;
  const playhead =
    trackId === song.id && playing
      ? currentSec > 35 || currentSec >= start
        ? currentSec
        : start + currentSec
      : null;

  const startFromClientX = (clientX: number, grabOffset: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return start;
    const ratio = (clientX - rect.left - grabOffset) / rect.width;
    return Math.min(maxStart, Math.max(0, ratio * duration));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const selectionLeft = rect.left + (start / duration) * rect.width;
    const selectionWidth = (clip / duration) * rect.width;
    const inside =
      e.clientX >= selectionLeft && e.clientX <= selectionLeft + selectionWidth;
    const grabOffset = inside ? e.clientX - selectionLeft : selectionWidth / 2;
    const move = (ev: PointerEvent) =>
      onChange(startFromClientX(ev.clientX, grabOffset));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    onChange(startFromClientX(e.clientX, grabOffset));
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div className="space-y-1.5 select-none">
      <div className="relative h-4 text-[10px] text-muted tabular-nums">
        {markers.map((t) => (
          <span
            key={t}
            className="absolute -translate-x-1/2"
            style={{ left: `${(t / duration) * 100}%` }}
          >
            {formatTime(t)}
          </span>
        ))}
      </div>
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        className="relative h-12 rounded-md bg-[#1c1c1c] overflow-hidden cursor-ew-resize touch-none"
      >
        <div className="absolute inset-x-1 inset-y-1 flex items-center gap-px">
          {peaks.map((peak, i) => (
            <span
              key={i}
              className="flex-1 rounded-full bg-white/80"
              style={{ height: `${Math.round(peak * 100)}%` }}
            />
          ))}
        </div>
        <div
          className="absolute inset-y-0 border-2 border-[#ff7a1a] bg-white/10"
          style={{ left: `${left}%`, width: `${width}%` }}
        >
          <span className="absolute -left-[3px] top-1 bottom-1 w-1.5 rounded-sm bg-[#ff7a1a]" />
          <span className="absolute -right-[3px] top-1 bottom-1 w-1.5 rounded-sm bg-[#ff7a1a]" />
        </div>
        {playhead != null && (
          <span
            className="absolute top-0 bottom-0 w-px bg-[#ff4d6d]"
            style={{
              left: `${Math.min(100, Math.max(0, (playhead / duration) * 100))}%`,
            }}
          />
        )}
      </div>
    </div>
  );
};

const SongRecommendations = ({
  songs,
  generationId,
  onSaved,
  onPick,
  initialSongs = [],
}: {
  songs: Song[];
  generationId?: string | null;
  onSaved?: (generation: any) => void;
  // Scheduler mode: hand the chosen songs back instead of saving them.
  onPick?: (songs: Song[]) => void;
  initialSongs?: Song[];
}) => {
  const { trackId, playing } = useSpotifyPlayer();
  const pickMode = !!onPick;
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Song[]>([]);
  const [searchedTerm, setSearchedTerm] = useState("");
  const [searchError, setSearchError] = useState("");
  const [selected, setSelected] = useState<string[]>(() =>
    initialSongs.map((s) => s.id),
  );
  const [knownSongs, setKnownSongs] = useState<Record<string, Song>>(() =>
    Object.fromEntries(initialSongs.map((s) => [s.id, s])),
  );
  const [starts, setStarts] = useState<Record<string, number>>(() =>
    Object.fromEntries(initialSongs.map((s) => [s.id, s.startSec || 0])),
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const searchId = useRef(0);

  const searchingActive = query.trim().length > 0;
  const canSearch = searchingActive && (!!generationId || pickMode);
  const searching = canSearch && searchedTerm !== query.trim();
  const visibleSongs = searchingActive ? results : songs;

  useEffect(() => {
    preloadSpotifyPlayer();
    songs.forEach((song) => {
      if (!song.previewUrl) resolvePreviewUrl(song);
    });
    setKnownSongs((prev) => {
      const next = { ...prev };
      songs.forEach((song) => {
        next[song.id] = song;
      });
      return next;
    });
  }, [songs]);

  useEffect(() => {
    const term = query.trim();
    const id = ++searchId.current;
    if (!term || (!generationId && !pickMode)) {
      setResults([]);
      setSearchedTerm("");
      setSearchError("");
      return;
    }
    setSearchedTerm("");
    setSearchError("");
    const timer = window.setTimeout(async () => {
      try {
        const q = encodeURIComponent(term);
        const { data: found } = await api.get<Song[]>(
          pickMode
            ? `/api/posts/songs?q=${q}`
            : `/api/posts/songs/search?q=${q}&generationId=${generationId}`,
        );
        if (id !== searchId.current) return;
        setResults(found);
        setKnownSongs((prev) => {
          const next = { ...prev };
          found.forEach((song) => {
            next[song.id] = song;
          });
          return next;
        });
        found.forEach((song) => {
          if (!song.previewUrl) resolvePreviewUrl(song);
        });
      } catch (err: any) {
        if (id !== searchId.current) return;
        setResults([]);
        setSearchError(
          err?.response?.data?.message || err.message || "Could not search songs.",
        );
      } finally {
        if (id === searchId.current) setSearchedTerm(term);
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [query, generationId, pickMode]);

  const toggleSelect = (song: Song) => {
    setSaved(false);
    setKnownSongs((prev) => ({ ...prev, [song.id]: song }));
    setSelected((prev) =>
      prev.includes(song.id)
        ? prev.filter((x) => x !== song.id)
        : [...prev, song.id],
    );
  };

  const handleSave = async () => {
    const chosen = selected
      .map((id) => knownSongs[id])
      .filter(Boolean)
      .map((s) => ({ ...s, startSec: starts[s.id] || 0 }));
    if (onPick) {
      onPick(chosen);
      return;
    }
    if (!generationId) {
      setError("Generate a post first, then save songs onto it.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const { data: generation } = await api.post(
        "/api/posts/generations/songs",
        {
          generationId,
          songs: chosen,
        },
      );
      onSaved?.(generation);
      setSaved(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <SearchIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs"
          className="w-full pl-10 pr-4 py-2.5 bg-fg/5 border border-fg/10 focus:border-fg/30 outline-none rounded-full text-sm text-fg placeholder:text-muted/70"
        />
      </div>

      {searching ? (
        <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted">
          <Loader2Icon className="size-4 animate-spin" />
          Searching songs...
        </div>
      ) : visibleSongs.length ? (
        <ul className="divide-y divide-fg/5 rounded-2xl border border-fg/5 overflow-hidden">
          {visibleSongs.map((song, i) => {
            const isCurrent = trackId === song.id;
            const isSelected = selected.includes(song.id);
            const start = starts[song.id] || 0;
            return (
              <li
                key={song.id}
                className={`px-3 py-2 transition-colors ${isSelected ? "bg-accent/10" : "hover:bg-fg/[0.03]"}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-4 text-xs text-muted tabular-nums">
                    {i + 1}
                  </span>
                  <button
                    onClick={() => playClip(song, start)}
                    title={isCurrent && playing ? "Pause" : "Play preview"}
                    className="relative size-10 shrink-0 rounded-lg overflow-hidden bg-fg/10 group/play"
                  >
                    {song.image && (
                      <img
                        src={song.image}
                        alt=""
                        className="size-full object-cover"
                      />
                    )}
                    <span
                      className={`absolute inset-0 flex items-center justify-center bg-black/50 text-white transition-opacity ${isCurrent ? "opacity-100" : "opacity-0 group-hover/play:opacity-100"}`}
                    >
                      {isCurrent && playing ? (
                        <PauseIcon className="size-4" />
                      ) : (
                        <PlayIcon className="size-4" />
                      )}
                    </span>
                  </button>
                  <div className="flex-1 min-w-0">
                    <a
                      href={song.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`block text-sm truncate hover:underline ${isCurrent ? "text-accent" : "text-fg"}`}
                    >
                      {song.name}
                    </a>
                    <p className="text-xs text-muted truncate">{song.artists}</p>
                  </div>
                  <span className="text-xs text-muted tabular-nums hidden sm:block">
                    {formatTime(song.durationMs / 1000)}
                  </span>
                  <label className="flex items-center gap-1.5 text-xs text-muted cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(song)}
                      className="size-4 accent-[var(--accent-purple)]"
                    />
                    Select
                  </label>
                </div>

                {isSelected && (
                  <div className="mt-2 ml-7 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-muted">
                      <span>Choose 30 seconds</span>
                      <span className="tabular-nums">
                        {formatTime(start)} –{" "}
                        {formatTime(
                          Math.min(start + CLIP, song.durationMs / 1000),
                        )}
                      </span>
                    </div>
                    <SongTrimmer
                      song={song}
                      start={start}
                      onChange={(next) => {
                        setStarts((prev) => ({ ...prev, [song.id]: next }));
                        setSaved(false);
                      }}
                    />
                    <button
                      onClick={() => playClip(song, start)}
                      className="text-xs text-accent hover:underline"
                    >
                      Preview this clip
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-muted text-center py-16">
          {searchingActive
            ? searchError || "No songs matched that search."
            : "No recommended songs for this post. Search to pick one."}
        </p>
      )}

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Drag the highlighted clip to choose the 30 seconds you want saved.
        </p>
        <button
          onClick={handleSave}
          disabled={selected.length === 0 || saving || saved}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-inverse text-inverse-fg hover:opacity-85 transition disabled:opacity-50 disabled:pointer-events-none"
        >
          {saving ? (
            <Loader2Icon className="size-3.5 animate-spin" />
          ) : saved ? (
            <BookmarkCheckIcon className="size-3.5" />
          ) : (
            <BookmarkIcon className="size-3.5" />
          )}
          {saved
            ? "Saved"
            : `Save selected${selected.length ? ` (${selected.length})` : ""}`}
        </button>
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
};

export const SavedSong = ({ song }: { song: Song }) => {
  const { trackId, playing } = useSpotifyPlayer();
  const ownerId = useId();
  const isCurrent = trackId === song.id;
  const start = song.startSec || 0;

  useEffect(() => () => stopOwnedPlayback(ownerId), [ownerId]);

  useEffect(() => {
    preloadSpotifyPlayer();
    if (!song.previewUrl) resolvePreviewUrl(song);
  }, [song]);

  return (
    <div
      className="flex items-center gap-2 p-2 rounded-xl bg-fg/[0.03] border border-fg/5"
      onClick={(e) => e.stopPropagation()}
    >
      <a
        href={song.url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 flex-1 min-w-0"
      >
        <img src={song.image} alt="" className="size-9 rounded-md object-cover" />
        <div className="min-w-0">
          <p className="text-sm text-fg truncate">{song.name}</p>
          <p className="text-xs text-muted truncate">
            {song.artists} · {formatTime(start)}–{formatTime(start + 30)}
          </p>
        </div>
      </a>
      <button
        type="button"
        onClick={() => playClip(song, start, ownerId)}
        title={isCurrent && playing ? "Pause" : "Play preview"}
        className="size-8 shrink-0 rounded-full bg-fg/5 border border-fg/10 text-fg flex items-center justify-center hover:bg-inverse hover:text-inverse-fg transition"
      >
        {isCurrent && playing ? (
          <PauseIcon className="size-3.5" />
        ) : (
          <PlayIcon className="size-3.5" />
        )}
      </button>
    </div>
  );
};

export default SongRecommendations;
