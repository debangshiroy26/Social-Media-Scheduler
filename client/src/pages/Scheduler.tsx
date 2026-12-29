import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { PLATFORMS } from "../assets/assets";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  CalendarIcon,
  ClockIcon,
  Loader2Icon,
  MusicIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";
import SongRecommendations, {
  SavedSong,
  type Song,
} from "../components/SongRecommendations";
import { stopPlayback } from "../spotifyPlayer";

const PostSongs = ({ songs }: { songs?: Song[] }) =>
  songs?.length ? (
    <div className="mt-3 space-y-2 max-w-md">
      {songs.map((song) => (
        <SavedSong key={song.id} song={song} />
      ))}
    </div>
  ) : null;

const Scheduler = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([]);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [songs, setSongs] = useState<Song[]>([]);
  const [songPickerOpen, setSongPickerOpen] = useState(false);
  const [defaultSongs, setDefaultSongs] = useState<Song[]>([]);
  const [loadingSongs, setLoadingSongs] = useState(false);
  const [songsError, setSongsError] = useState("");

  const pickerSongs = useMemo(
    () => [
      ...songs,
      ...defaultSongs.filter((d) => !songs.some((s) => s.id === d.id)),
    ],
    [songs, defaultSongs],
  );

  const openSongPicker = async () => {
    stopPlayback();
    setSongPickerOpen(true);
    if (defaultSongs.length || loadingSongs) return;
    setLoadingSongs(true);
    setSongsError("");
    try {
      const { data } = await api.get<Song[]>("/api/posts/songs");
      setDefaultSongs(data);
    } catch (error: any) {
      setSongsError(error?.response?.data?.message || error.message);
    } finally {
      setLoadingSongs(false);
    }
  };

  useEffect(() => {
    if (!songPickerOpen) return;
    return () => stopPlayback();
  }, [songPickerOpen]);

  const fetchPosts = useCallback(async () => {
    try {
      const { data } = await api.get(`/api/posts?t=${Date.now()}`);
      setPosts(data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || error.message);
    }
  }, []);

  const fetchAccounts = useCallback(async () => {
    try {
      const { data } = await api.get("/api/accounts");
      setConnectedPlatforms(
        data
          .filter((account: any) => account.status === "connected")
          .map((account: any) => account.platform),
      );
    } catch (error: any) {
      toast.error(error?.response?.data?.message || error.message);
    }
  }, []);

  // Load the current server state whenever the Scheduler mounts.
  useEffect(() => {
    void fetchPosts();
    void fetchAccounts();
  }, [fetchPosts, fetchAccounts]);

  useEffect(() => () => stopPlayback(), []);

  // Automatically refresh posts as soon as a scheduled post becomes due.
  useEffect(() => {
    const scheduledPosts = posts.filter((post) => post.status === "scheduled");

    if (scheduledPosts.length === 0) return;

    const scheduledTimes = scheduledPosts
      .map((post) => new Date(post.scheduledFor).getTime())
      .filter(Number.isFinite);

    if (scheduledTimes.length === 0) return;

    const nextScheduledTime = Math.min(...scheduledTimes);
    const msUntilDue = nextScheduledTime - Date.now();

    // If the post is still in the future, wait until its scheduled time.
    if (msUntilDue > 0) {
      const timeout = window.setTimeout(() => {
        void fetchPosts();
      }, msUntilDue + 1000);

      return () => window.clearTimeout(timeout);
    }

    // Once the post is due/overdue, poll every 3s until it leaves "scheduled".
    const interval = window.setInterval(() => {
      void fetchPosts();
    }, 3000);

    return () => window.clearInterval(interval);
  }, [posts, fetchPosts]);

  const scheduled = posts.filter((p) => p.status === "scheduled");
  const published = posts.filter((p) => p.status === "published");

  const togglePlatform = (id: string) => {
    if (!connectedPlatforms.includes(id)) return;
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedPlatforms.length === 0) {
      toast.error("Select at least one platform");
      return;
    }
    if (!scheduledDate || !scheduledTime) {
      toast.error("Select date and time");
      return;
    }
    if (selectedPlatforms.includes("instagram") && !mediaFile) {
      toast.error("Instagram requires an image or video");
      return;
    }

    const scheduledFor = new Date(
      `${scheduledDate}T${scheduledTime}`,
    ).toISOString();

    const formData = new FormData();

    formData.append("content", content);
    formData.append("scheduledFor", scheduledFor);
    formData.append("status", "scheduled");
    formData.append("platforms", JSON.stringify(selectedPlatforms));
    if (mediaFile) formData.append("media", mediaFile);
    if (songs.length) formData.append("songs", JSON.stringify(songs));

    setLoading(true);

    try {
      await api.post("/api/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Post scheduled!");
      setContent("");
      setScheduledDate("");
      setScheduledTime("");
      setSelectedPlatforms([]);
      setMediaFile(null);
      setSongs([]);

      await fetchPosts();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Compose Panel */}
      <div className="w-full lg:w-[460px] shrink-0">
        <div className="bg-surface rounded-3xl border border-fg/5 p-6">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-lg font-medium tracking-tight text-fg">
              Compose Post
            </h2>
          </div>

          <form className="space-y-5" onSubmit={handleSchedule}>
            {/* Platforms */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">
                Platforms
              </label>
              <div className="flex flex-wrap gap-3">
                {PLATFORMS.map((p) => {
                  const isConnected = connectedPlatforms.includes(p.id);
                  const active =
                    isConnected && selectedPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={!isConnected}
                      title={
                        isConnected ? p.name : `${p.name} (not connected)`
                      }
                      onClick={() => togglePlatform(p.id)}
                      className={`flex items-center gap-1.5 p-3 rounded-full border transition-all duration-150 ${!isConnected
                          ? "border-fg/5 text-muted/40 opacity-40 cursor-not-allowed"
                          : active
                            ? "bg-inverse border-inverse text-inverse-fg scale-103"
                            : "border-fg/10 text-muted hover:border-fg/20 hover:text-fg"
                        }`}
                    >
                      <p.icon className="size-4.5" />
                    </button>
                  );
                })}
              </div>
            </div>
            {/* Content */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">
                Content
              </label>
              <textarea
                required
                rows={5}
                placeholder="What do you want to share today?"
                className="w-full px-5 py-4 bg-fg/5 border border-fg/10 focus:border-fg/30 rounded-2xl text-fg text-sm placeholder:text-muted/70 outline-none resize-none transition-colors"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div
                className={`text-right text-xs mt-1 font-medium ${content.length > 270 ? "text-danger" : "text-muted"}`}
              >
                {content.length}/280
              </div>
            </div>
            {/* Media upload */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">
                Media (optioanl)
              </label>
              {mediaFile ? (
                <div className="relative rounded-2xl overflow-hidden border border-fg/10 bg-fg/5">
                  {mediaFile.type.startsWith("image/") ? (
                    <img
                      src={URL.createObjectURL(mediaFile)}
                      alt="preview"
                      className="w-full h-40 object-cover"
                    />
                  ) : (
                    <video
                      src={URL.createObjectURL(mediaFile)}
                      className="w-full h-40 object-cover"
                      controls
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setMediaFile(null)}
                    className="absolute top-2 right-2 size-7 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors"
                  >
                    <XIcon className="size-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 p-5 py-10 border-2 border-dashed border-fg/10 rounded-2xl cursor-pointer hover:border-fg/25 hover:bg-fg/[0.03] transition-all group">
                  <span className="text-sm text-muted group-hover:text-fg transition-colors">
                    Click to upload image or video
                  </span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) =>
                      e.target.files?.[0] && setMediaFile(e.target.files[0])
                    }
                  />
                </label>
              )}
            </div>
            {/* Song */}
            <div>
              <label className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">
                Song (optional)
              </label>
              {songs.length ? (
                <div className="space-y-2">
                  {songs.map((song) => (
                    <div key={song.id} className="flex items-center gap-2">
                      <div className="flex-1 min-w-0">
                        <SavedSong song={song} />
                      </div>
                      <button
                        type="button"
                        title="Remove song"
                        onClick={() =>
                          setSongs((prev) =>
                            prev.filter((s) => s.id !== song.id),
                          )
                        }
                        className="size-7 shrink-0 rounded-full text-muted hover:bg-danger/10 hover:text-danger flex items-center justify-center transition-colors"
                      >
                        <XIcon className="size-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={openSongPicker}
                    className="text-xs text-accent hover:underline"
                  >
                    Change selection
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={openSongPicker}
                  className="w-full flex items-center justify-center gap-2 py-3.5 border-2 border-dashed border-fg/10 rounded-2xl text-sm text-muted hover:border-fg/25 hover:bg-fg/[0.03] hover:text-fg transition-all"
                >
                  <MusicIcon className="size-4" />
                  Add a song
                </button>
              )}
            </div>
            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">
                  Date
                </label>
                <div className="relative">
                  <CalendarIcon className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />

                  <input
                    type="date"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-fg/5 border border-fg/10 focus:border-fg/30 rounded-full text-fg text-sm outline-none transition-colors"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted uppercase tracking-widest mb-2">
                  Time
                </label>
                <div className="relative">
                  <ClockIcon className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />

                  <input
                    type="time"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-fg/5 border border-fg/10 focus:border-fg/30 rounded-full text-fg text-sm outline-none transition-colors"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                  />
                </div>
              </div>
            </div>
            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-inverse text-inverse-fg font-semibold hover:opacity-85 transition-all rounded-full"
            >
              {loading ? (
                <>
                  <div className="size-4 border-2 border-inverse-fg border-t-transparent rounded-full animate-spin" />
                  Scheduling...
                </>
              ) : (
                <>
                  Schedule Post
                  <ArrowRightIcon className="size-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Queue Panels */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        {/* Upcoming */}
        <div className="bg-surface rounded-3xl border border-fg/5 overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-fg/5">
            <CalendarDaysIcon className="size-4 text-muted" />
            <h3 className="text-fg text-sm font-medium">Upcoming</h3>
            <span className="ml-auto text-xs font-bold bg-fg/5 border border-fg/10 text-fg px-2.5 py-0.5 rounded-full">
              {scheduled.length}
            </span>
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-fg/5">
            {scheduled.length === 0 ? (
              <div className="py-10 text-center text-muted text-sm">
                No posts scheduled yet
              </div>
            ) : (
              scheduled.map((post) => (
                <div
                  key={post._id}
                  className="px-5 py-4 hover:bg-fg/[0.03] transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-1.5 items-center">
                      {post.platforms.map((pl: string) => {
                        const meta = PLATFORMS.find((p) => p.id === pl);
                        return meta ? (
                          <meta.icon key={pl} className="size-3.5 text-muted" />
                        ) : null;
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      {post.mediaType && (
                        <span className="text-xs bg-fg/5 text-fg/80 border border-fg/10 px-2 py-0.5 rounded-full font-semibold capitalize">
                          {post.mediaType}
                        </span>
                      )}
                      <span className="text-xs text-muted">
                        {new Date(post.scheduledFor).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-fg/70 line-clamp-2 max-w-md">
                    {post.content}
                  </p>
                  <PostSongs songs={post.songs} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Published */}
        <div className="bg-surface rounded-3xl border border-fg/5 overflow-hidden">
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-fg/5">
            <SendIcon className="size-4 text-muted" />
            <h3 className="text-fg text-sm font-medium">Published</h3>
            <span className="ml-auto text-xs font-bold bg-fg/5 border border-fg/10 text-fg px-2.5 py-0.5 rounded-full">
              {published.length}
            </span>
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-fg/5">
            {published.length === 0 ? (
              <div className="py-10 text-center text-muted text-sm">
                No published posts yet
              </div>
            ) : (
              published.map((post) => (
                <div
                  key={post._id}
                  className="px-5 py-4 hover:bg-fg/[0.03] transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex gap-1.5 items-center">
                      {post.platforms.map((pl: string) => {
                        const meta = PLATFORMS.find((p) => p.id === pl);
                        return meta ? (
                          <meta.icon key={pl} className="size-3.5 text-muted" />
                        ) : null;
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      {post.mediaType && (
                        <span className="text-xs bg-fg/5 text-fg/80 border border-fg/10 px-2 py-0.5 rounded-full font-semibold capitalize">
                          {post.mediaType}
                        </span>
                      )}
                      <span className="text-xs text-muted">
                        {new Date(post.updatedAt).toLocaleString()}
                      </span>
                      <span className="text-xs bg-success/10 text-success border border-success/20 px-2 py-0.5 rounded-full">
                        Published
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-fg/70 line-clamp-2 max-w-4/5">
                    {post.content}
                  </p>
                  <PostSongs songs={post.songs} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {songPickerOpen &&
        createPortal(
          <div
            onClick={() => setSongPickerOpen(false)}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Choose a song"
              onClick={(e) => e.stopPropagation()}
              className="bg-surface text-fg rounded-3xl shadow-2xl w-full max-w-2xl border border-fg/10 overflow-hidden flex flex-col max-h-[min(720px,90vh)] animate-reveal"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-fg/5">
                <MusicIcon className="size-4 text-accent" />
                <h3 className="font-medium tracking-tight">Choose a song</h3>
                <button
                  type="button"
                  title="Close"
                  onClick={() => setSongPickerOpen(false)}
                  className="ml-auto p-2 rounded-full hover:bg-fg/10 text-muted hover:text-fg transition-colors"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5">
                {loadingSongs ? (
                  <div className="flex items-center justify-center gap-2 py-16 text-sm text-muted">
                    <Loader2Icon className="size-4 animate-spin" />
                    Loading songs...
                  </div>
                ) : (
                  <>
                    <SongRecommendations
                      songs={pickerSongs}
                      initialSongs={songs}
                      onPick={(picked) => {
                        setSongs(picked);
                        setSongPickerOpen(false);
                      }}
                    />
                    {songsError && (
                      <p className="text-xs text-danger mt-3">{songsError}</p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default Scheduler;
