import { useEffect, useState } from "react";
import {
  BookmarkCheckIcon,
  BookmarkIcon,
  Loader2Icon,
  PauseIcon,
  PlayIcon,
} from "lucide-react";
import { api } from "../api";
import {
  playClip,
  preloadSpotifyPlayer,
  resolvePreviewUrl,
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
};

const CLIP = 30;

export const formatTime = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const SongRecommendations = ({
  songs,
  generationId,
  onSaved,
}: {
  songs: Song[];
  generationId?: string | null;
  onSaved: (generation: any) => void;
}) => {
  const { trackId, playing } = useSpotifyPlayer();
  const [selected, setSelected] = useState<string[]>([]);
  const [starts, setStarts] = useState<Record<string, number>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    preloadSpotifyPlayer();
    songs.forEach((song) => {
      if (!song.previewUrl) resolvePreviewUrl(song);
    });
  }, [songs]);

  const toggleSelect = (id: string) => {
    setSaved(false);
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSave = async () => {
    if (!generationId) {
      setError("Generate a post first, then save songs onto it.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const generation = await api("/api/posts/generations/songs", {
        method: "POST",
        body: {
          generationId,
          songs: songs
            .filter((s) => selected.includes(s.id))
            .map((s) => ({ ...s, startSec: starts[s.id] || 0 })),
        },
      });
      onSaved(generation);
      setSaved(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-2">
      <ul className="divide-y divide-fg/5 rounded-2xl border border-fg/5 overflow-hidden">
        {songs.map((song, i) => {
          const isCurrent = trackId === song.id;
          const isSelected = selected.includes(song.id);
          const maxStart = Math.max(0, Math.floor(song.durationMs / 1000) - CLIP);
          const start = starts[song.id] || 0;
          return (
            <li
              key={song.id}
              className={`px-3 py-2 transition-colors ${isSelected ? "bg-accent/10" : "hover:bg-fg/[0.03]"}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-4 text-xs text-muted tabular-nums">{i + 1}</span>
                <button
                  onClick={() => playClip(song, start)}
                  title={isCurrent && playing ? "Pause" : "Play preview"}
                  className="relative size-10 shrink-0 rounded-lg overflow-hidden bg-fg/10 group/play"
                >
                  {song.image && (
                    <img src={song.image} alt="" className="size-full object-cover" />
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
                    onChange={() => toggleSelect(song.id)}
                    className="size-4 accent-[var(--accent-purple)]"
                  />
                  Select
                </label>
              </div>

              {isSelected && (
                <div className="mt-2 ml-7 space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-muted">
                    <span>Choose 30 seconds</span>
                    <span className="tabular-nums">
                      {formatTime(start)} – {formatTime(Math.min(start + CLIP, song.durationMs / 1000))}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={maxStart}
                    step={1}
                    value={start}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      setStarts((prev) => ({ ...prev, [song.id]: next }));
                      setSaved(false);
                    }}
                    className="w-full accent-[var(--accent-purple)]"
                  />
                  <button
                    onClick={() => playClip(song, start)}
                    className="text-xs text-accent hover:underline"
                  >
                    Preview this song
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Drag the slider to mark the 30 seconds you want saved. Play uses a 30-second preview.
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
  const isCurrent = trackId === song.id;
  const start = song.startSec || 0;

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
        onClick={() => playClip(song, start)}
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
