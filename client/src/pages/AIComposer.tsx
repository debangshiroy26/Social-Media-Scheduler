import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
// import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { PLATFORMS } from "../assets/assets";
import api from "../api/axios";
import SongRecommendations, {
  SavedSong,
  type Song,
} from "../components/SongRecommendations";
import { preloadSpotifyPlayer, stopPlayback } from "../spotifyPlayer";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  HistoryIcon,
  ImageIcon,
  Loader2Icon,
  MusicIcon,
  RotateCcwIcon,
  TimerIcon,
  Wand2Icon,
  XIcon,
} from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  mediaUrl?: string;
  imageError?: string;
  songs?: Song[];
  prompt?: string;
  tone?: string;
  generationId?: string | null;
};

const AIComposer = () => {
  // const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Professional");
  const [generateImage, setGenerateImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [generations, setGenerations] = useState<any[]>([]);
  const [lastGenerationId, setLastGenerationId] = useState<string | null>(null);
  const [recommendedSongs, setRecommendedSongs] = useState<Song[]>([]);
  const [songModalOpen, setSongModalOpen] = useState(false);
  const [songsError, setSongsError] = useState("");
  const threadRef = useRef<HTMLDivElement>(null);

  //Scheduling state
  const [activeScheduler, setActiveScheduler] = useState<any>(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [scheduling, setScheduling] = useState(false);

  const [error, setError] = useState("");

  const fetchGenerations = async () => {
    try {
      const { data } = await api.get("/api/posts/generations");
      setGenerations(
        Array.isArray(data)
          ? data
          : Array.isArray(data?.generations)
            ? data.generations
            : []
      );
    } catch (err: any) {
      setGenerations([]);
      setError(err?.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchGenerations();
    preloadSpotifyPlayer();
  }, []);

  useEffect(() => {
    threadRef.current?.scrollTo({
      top: threadRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    if (!songModalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      stopPlayback();
    };
  }, [songModalOpen]);

  useEffect(() => {
    if (!activeScheduler) return;
    return () => stopPlayback();
  }, [activeScheduler]);

  const openSongModal = () => {
    if (!lastGenerationId) return;
    setSongModalOpen(true);
  };

  const handleGenerate = async () => {
    const text = prompt.trim();
    if (!text) {
      setError("Please enter an idea for your post.");
      return;
    }
    setLoading(true);
    setError("");
    setPrompt("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    try {
      const { data: reply } = await api.post("/api/posts/generate", {
        prompt: text,
        tone,
        generateImage,
        generationId: lastGenerationId,
        history: messages.map(({ role, content }) => ({ role, content })),
      });

      // Songs are chosen from the music modal and saved onto the generated post
      if (reply.songRequest && !reply._id) {
        setRecommendedSongs(reply.songs || []);
        setSongsError(reply.songError || "");
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: lastGenerationId
              ? "Song recommendations are ready. Open the music icon to choose them."
              : "Generate a post first, then open the music icon to choose songs.",
            prompt: text,
            tone,
            generationId: lastGenerationId,
          },
        ]);
        if (lastGenerationId) setSongModalOpen(true);
        return;
      }

      const {
        songs,
        songError,
        imageError,
        songRequest,
        query,
        ...generation
      } = reply;
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: generation.content,
          mediaUrl: generation.mediaUrl,
          imageError,
        },
      ]);
      setLastGenerationId(generation._id);
      setRecommendedSongs(songs || []);
      setSongsError(songError || "");
      setGenerations((prev) => [generation, ...prev]);
      if (songRequest) setSongModalOpen(true);
    } catch (err: any) {
      setMessages((prev) => prev.slice(0, -1));
      setPrompt(text);
      setError(err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setPrompt("");
    setError("");
    setLastGenerationId(null);
    setRecommendedSongs([]);
    setSongModalOpen(false);
    setSongsError("");
  };

  const openScheduler = (generation: any) => {
    setActiveScheduler(generation);
    setSelectedPlatforms([]);
    setScheduledDate("");
    setScheduledTime("");
  };

  const handleSchedule = async () => {
    if (!activeScheduler) return;
    if (selectedPlatforms.length === 0) {
      toast.error("Select at least one platform");
      return;
    }
    if (!scheduledDate || !scheduledTime) {
      toast.error("Select date and time");
      return;
    }
    if (selectedPlatforms.includes("instagram") && !activeScheduler.mediaUrl) {
      toast.error("Instagram requires an image or video");
      return;
    }

    const scheduledFor = new Date(
      `${scheduledDate}T${scheduledTime}`,
    ).toISOString();

    setScheduling(true);
    try {
      await api.post("/api/posts", {
        content: activeScheduler.content,
        platforms: selectedPlatforms,
        scheduledFor,
        status: "scheduled",
        songs: activeScheduler.songs || [],
        ...(activeScheduler.mediaUrl && {
          mediaUrl: activeScheduler.mediaUrl,
          mediaType: activeScheduler.mediaType || "image",
        }),
      });
      toast.success("Post scheduled!");
      stopPlayback();
      setActiveScheduler(null);
      setSelectedPlatforms([]);
      setScheduledDate("");
      setScheduledTime("");
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message ||
          err.message ||
          "Could not schedule the post.",
      );
    } finally {
      setScheduling(false);
    }
  };

  const tones = ["Professional", "Creative", "Funny", "Minimalist", "Excited"];
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      {/* Input Section */}
      <div
        className={`space-y-6 text-center ${messages.length ? "mt-4" : "mt-20"}`}
      >
        {messages.length === 0 ? (
          <h1 className="text-4xl md:text-6xl font-medium tracking-tighter leading-[0.9] text-fg">
            What should we{" "}
            <span className="font-serif italic text-fg/50">create</span> today
          </h1>
        ) : (
          <div className="bg-surface border border-fg/10 rounded-3xl text-left overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-fg/5">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                AI Composer chat
              </span>
              <button
                onClick={handleNewChat}
                disabled={loading}
                className="flex items-center gap-1.5 text-xs text-muted hover:text-fg px-3 py-1.5 rounded-full hover:bg-fg/5 transition"
              >
                <RotateCcwIcon className="size-3.5" />
                New chat
              </button>
            </div>
            <div
              ref={threadRef}
              className="max-h-[36rem] overflow-y-auto p-5 space-y-4"
            >
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <p className="max-w-[80%] bg-inverse text-inverse-fg text-sm px-4 py-2.5 rounded-2xl rounded-br-sm whitespace-pre-wrap">
                      {m.content}
                    </p>
                  </div>
                ) : (
                  <div key={i} className="flex gap-3">
                    <div className="size-8 shrink-0 rounded-full bg-accent/15 border border-accent/20 text-accent flex items-center justify-center">
                      <Wand2Icon className="size-4" />
                    </div>
                    <div className="max-w-[80%] bg-surface-highlight border border-fg/5 rounded-2xl rounded-tl-sm px-4 py-3 space-y-3">
                      {m.mediaUrl && (
                        <img
                          src={m.mediaUrl}
                          alt="AI generated"
                          className="w-56 max-w-full aspect-square object-cover rounded-xl border border-fg/10"
                        />
                      )}
                      <p className="text-sm text-fg/90 leading-relaxed whitespace-pre-wrap">
                        {m.content}
                      </p>
                      {m.imageError && (
                        <p className="text-xs text-warning">{m.imageError}</p>
                      )}
                    </div>
                  </div>
                ),
              )}
              {loading && (
                <div className="flex gap-3">
                  <div className="size-8 shrink-0 rounded-full bg-accent/15 border border-accent/20 text-accent flex items-center justify-center">
                    <Wand2Icon className="size-4" />
                  </div>
                  <div className="flex items-center gap-2 bg-surface-highlight border border-fg/5 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-muted">
                    <Loader2Icon className="size-4 animate-spin" />
                    {generateImage
                      ? "Writing post and creating image..."
                      : "Writing..."}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        <div className={`relative group ${messages.length ? "" : "mt-12"}`}>
          <textarea
            className="w-full px-6 py-6 pb-16 glass-panel rounded-3xl text-fg placeholder:text-muted/70 outline-none focus:border-fg/25 transition resize-none h-40"
            placeholder={
              messages.length
                ? "Ask for changes...(e.g. Make it shorter and add a call to action)"
                : "Share your idea...(e.g. A post about the launch of our new eco-friendly coffee beans). You can also ask for song recommendations."
            }
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (!loading) handleGenerate();
              }
            }}
          />
          <div className="absolute bottom-4 right-3 flex items-center gap-2 text-sm">
            <button
              type="button"
              onClick={() => setGenerateImage(!generateImage)}
              title={generateImage ? "AI image on" : "AI image off"}
              aria-pressed={generateImage}
              className={`size-10 rounded-full border flex items-center justify-center transition ${generateImage
                  ? "bg-accent text-white border-accent"
                  : "bg-fg/5 border-fg/10 text-fg/80 hover:border-fg/20 hover:text-fg"
                }`}
            >
              <ImageIcon className="size-4" />
            </button>
            <button
              type="button"
              onClick={openSongModal}
              disabled={!lastGenerationId}
              title={
                lastGenerationId
                  ? "Recommended songs"
                  : "Generate a post to see song recommendations"
              }
              className={`size-10 rounded-full border flex items-center justify-center transition ${lastGenerationId
                  ? "bg-fg/5 border-fg/10 text-fg/80 hover:border-fg/20 hover:text-fg"
                  : "bg-fg/5 border-fg/10 text-muted opacity-40 cursor-not-allowed"
                }`}
            >
              <MusicIcon className="size-4" />
            </button>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="bg-inverse text-inverse-fg font-semibold hover:opacity-85 transition-all flex items-center gap-2 px-5 py-2 rounded-full disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2Icon className="size-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  Generate
                  <ArrowRightIcon className="size-4" />
                </>
              )}
            </button>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {tones.map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all border ${tone === t
                  ? "bg-inverse border-inverse text-inverse-fg"
                  : "bg-fg/5 border-fg/10 text-muted hover:border-fg/20 hover:text-fg"
                }`}
            >
              {t}
            </button>
          ))}
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
      </div>

      {/* AI Generated  Posts */}
      <div className="space-y-6 pt-12 border-t border-fg/5">
        <div className="flex items-center justify-between text-fg">
          <div className="flex items-center gap-2">
            <HistoryIcon className="size-5 text-muted" />
            <h2 className="text-xl font-medium tracking-tight">
              Recent Generations
            </h2>
          </div>
          <span className="text-xs text-muted bg-fg/5 border border-fg/10 px-3 py-1 rounded-full">
            {generations.length} total
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {generations.map((gen) => (
            <div
              key={gen._id}
              onClick={() => openScheduler(gen)}
              className="group cursor-pointer bg-surface rounded-3xl border border-fg/5 p-5 card-hover transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-linear-to-br from-fg/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex flex-col h-full space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-muted uppercase tracking-widest">
                    {new Date(gen.createdAt).toLocaleString()}
                  </span>
                  <span className="text-xs text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full">
                    {gen.tone}
                  </span>
                </div>
                <p className="text-sm text-fg/80 line-clamp-3 leading-relaxed flex-1">
                  {gen.content}
                </p>
                {gen.mediaUrl && (
                  <div className="rounded-2xl overflow-hidden border border-fg/5 bg-fg/5">
                    <img
                      src={gen.mediaUrl}
                      alt="Gen"
                      className="w-full aspect-video object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                )}
                {!!gen.songs?.length && (
                  <div className="space-y-2">
                    {gen.songs.map((s: Song) => (
                      <SavedSong key={s.id} song={s} />
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => openScheduler(gen)}
                    className="flex-1 bg-fg/5 border border-fg/10 hover:bg-inverse hover:text-inverse-fg text-fg/80 text-xs font-medium py-2.5 rounded-full transition-all"
                  >
                    Schedule Post
                  </button>
                </div>
              </div>
            </div>
          ))}
          {generations.length === 0 && (
            <div className="col-span-full py-20 text-center space-y-2">
              <div className="size-12 bg-fg/5 border border-fg/10 rounded-2xl flex items-center justify-center mx-auto text-muted">
                <Wand2Icon className="size-6" />
              </div>
              <p className="text-muted text-sm">
                No content generated yet. Try generating some content using the
                AI.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Scheduler Modal */}
      {activeScheduler &&
        createPortal(
          <div
            onClick={() => setActiveScheduler(null)}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface text-fg rounded-3xl shadow-2xl w-full max-w-3xl border border-fg/10 overflow-hidden flex flex-col max-h-[min(600px,90vh)] animate-reveal"
            >
              <div className="flex items-center gap-3 px-6 py-4 border-b border-fg/5">
                <h3 className="font-medium tracking-tight">
                  Schedule Generation
                </h3>
                {activeScheduler.tone && (
                  <span className="text-xs text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-full">
                    {activeScheduler.tone}
                  </span>
                )}
                <button
                  onClick={() => {
                    stopPlayback();
                    setActiveScheduler(null);
                  }}
                  className="ml-auto p-2 rounded-full hover:bg-fg/10 text-muted hover:text-fg transition-colors"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
              <div className="flex-1 min-h-0 grid md:grid-cols-[1.15fr_1fr] overflow-y-auto overscroll-contain md:overflow-hidden">
                {/* Preview */}
                <div className="p-6 space-y-4 md:overflow-y-auto md:overscroll-contain md:border-r border-fg/5">
                  <div>
                    <p className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-1.5">
                      Prompt
                    </p>
                    <p className="text-sm text-fg/70 line-clamp-2">
                      {activeScheduler.prompt}
                    </p>
                  </div>
                  {activeScheduler.mediaUrl && (
                    <img
                      src={activeScheduler.mediaUrl}
                      alt="preview"
                      className="w-full aspect-video object-cover rounded-2xl border border-fg/10"
                    />
                  )}
                  <div>
                    <p className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-1.5">
                      Post
                    </p>
                    <p className="text-sm text-fg/90 leading-relaxed whitespace-pre-wrap">
                      {activeScheduler.content}
                    </p>
                  </div>
                  {!!activeScheduler.songs?.length && (
                    <div className="space-y-2">
                      {activeScheduler.songs.map((s: Song) => (
                        <SavedSong key={s.id} song={s} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Options */}
                <div className="p-6 flex flex-col gap-6 bg-fg/[0.02]">
                  <div>
                    <label className="block text-[10px] font-semibold text-muted uppercase tracking-widest mb-3">
                      Select Channels
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PLATFORMS.map((p) => {
                        const active = selectedPlatforms.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            onClick={() =>
                              setSelectedPlatforms((prev) =>
                                prev.includes(p.id)
                                  ? prev.filter((x) => x !== p.id)
                                  : [...prev, p.id],
                              )
                            }
                            title={p.name}
                            className={`p-2.5 rounded-full border text-xs transition-all ${active ? "bg-inverse border-inverse text-inverse-fg" : "bg-fg/5 border-fg/10 text-muted hover:border-fg/20 hover:text-fg"}`}
                          >
                            <p.icon className="size-4.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-muted uppercase tracking-widest mb-3">
                      Date & Time
                    </label>
                    <div className="space-y-3">
                      <div className="relative">
                        <CalendarIcon className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                        <input
                          type="date"
                          className="w-full pl-11 pr-4 py-3 bg-fg/5 border border-fg/10 focus:border-fg/30 rounded-full text-fg text-sm focus:outline-none transition-all"
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                        />
                      </div>
                      <div className="relative">
                        <ClockIcon className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                        <input
                          type="time"
                          className="w-full pl-11 pr-4 py-3 bg-fg/5 border border-fg/10 focus:border-fg/30 rounded-full text-fg text-sm focus:outline-none transition-all"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleSchedule}
                    disabled={scheduling}
                    className="mt-auto w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-inverse text-inverse-fg font-semibold hover:opacity-85 transition disabled:opacity-60"
                  >
                    {scheduling ? (
                      <Loader2Icon className="size-4 animate-spin" />
                    ) : (
                      <TimerIcon className="size-4" />
                    )}
                    Schedule Post
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {songModalOpen &&
        lastGenerationId &&
        createPortal(
          <div
            onClick={() => setSongModalOpen(false)}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-surface text-fg rounded-3xl shadow-2xl w-full max-w-2xl border border-fg/10 overflow-hidden flex flex-col max-h-[min(720px,90vh)] animate-reveal"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-fg/5">
                <MusicIcon className="size-4 text-accent" />
                <h3 className="font-medium tracking-tight">Songs</h3>
                <button
                  onClick={() => {
                    stopPlayback();
                    setSongModalOpen(false);
                  }}
                  className="ml-auto p-2 rounded-full hover:bg-fg/10 text-muted hover:text-fg transition-colors"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5">
                <SongRecommendations
                  songs={recommendedSongs}
                  generationId={lastGenerationId}
                  onSaved={(generation) => {
                    setGenerations((prev) =>
                      prev.map((g) =>
                        g._id === generation._id ? generation : g,
                      ),
                    );
                    setSongModalOpen(false);
                  }}
                />
                {!recommendedSongs.length && songsError && (
                  <p className="text-xs text-danger mt-3">{songsError}</p>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default AIComposer;
