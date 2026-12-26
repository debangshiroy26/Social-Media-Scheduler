import { useCallback, useEffect, useState } from "react";
import { PLATFORMS } from "../assets/assets";
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  CalendarIcon,
  ClockIcon,
  SendIcon,
  XIcon,
} from "lucide-react";
import api from "../api/axios";
import toast from "react-hot-toast";

const Scheduler = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [content, setContent] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchPosts = useCallback(async () => {
    try {
      const { data } = await api.get(`/api/posts?t=${Date.now()}`);
      setPosts(data);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || error.message);
    }
  }, []);

  // Load the current server state whenever the Scheduler mounts.
  useEffect(() => {
    void fetchPosts();
  }, [fetchPosts]);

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

  const togglePlatform = (id: string) =>
    setSelectedPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );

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
                  const active = selectedPlatforms.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => togglePlatform(p.id)}
                      className={`flex items-center gap-1.5 p-3 rounded-full border transition-all duration-150 ${active ? "bg-inverse border-inverse text-inverse-fg scale-103" : "border-fg/10 text-muted hover:border-fg/20 hover:text-fg"}`}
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
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scheduler;
