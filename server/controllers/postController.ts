import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import axios from "axios";
import { saveMedia } from "../config/storage.js";
import { uploadImage } from "../config/cloudinary.js";
import { searchSpotifyTracks } from "../config/spotify.js";
import { Generation } from "../models/Generation.js";
import { Post } from "../models/Post.js";

// Generate post
// POST /api/posts/generate
export const generatePost = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { prompt, tone, generateImage, history = [], generationId } = req.body;
    if (!prompt?.trim()) {
      res.status(400).json({ message: "Prompt is required." });
      return;
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      res.status(400).json({
        message:
          "Groq API Key is missing. Please add it to your server/.env file.",
      });
      return;
    }

    // Song recommendations: when the user asks for songs, search Spotify
    // using keywords from the conversation so far. Nothing is saved yet.
    let songQuery = "";
    if (/\b(songs?|music|tracks?|playlist)\b/i.test(prompt)) {
      const keywordResponse = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "openai/gpt-oss-120b",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: `The user is chatting with a social media post writer.
        "wantsSongs": true only if this message asks for song or music recommendations.
        "wantsPost": true if this same message also asks for a social media post, caption, or new post idea to be written. A message can want both.
        "wantsPost" is false when they only ask for songs for a post that already exists in the conversation.
        "query": 2 to 5 song-search keywords (mood, genre, topic) taken from the whole conversation.
        Reply only as JSON: {"wantsSongs": boolean, "wantsPost": boolean, "query": string}`,
            },
            ...(Array.isArray(history) ? history : [])
              .filter((m: any) => typeof m?.content === "string")
              .slice(-10)
              .map((m: any) => ({ role: m.role, content: m.content })),
            { role: "user", content: prompt },
          ],
        },
        { headers: { Authorization: `Bearer ${apiKey}` } },
      );
      let intent: any = {};
      try {
        intent = JSON.parse(
          keywordResponse.data.choices?.[0]?.message?.content || "{}",
        );
      } catch (e) {
        intent = {};
      }

      if (intent.wantsSongs && intent.wantsPost) {
        songQuery = String(intent.query || prompt).slice(0, 100);
      } else if (intent.wantsSongs) {
        if (!generationId) {
          res.status(400).json({
            message: "Generate a post first, then ask for song recommendations.",
          });
          return;
        }
        const existing = await Generation.findOne({
          _id: generationId,
          user: req.user._id,
        });
        if (!existing) {
          res.status(404).json({
            message: "Generate a post first, then ask for song recommendations.",
          });
          return;
        }
        const query = String(
          intent.query || existing.prompt || prompt,
        ).slice(0, 100);
        let songs: any[] = [];
        try {
          songs = await searchSpotifyTracks(query, 10);
        } catch (err: any) {
          res.status(502).json({
            message: err?.message?.startsWith("Spotify credentials")
              ? err.message
              : "Could not fetch songs from Spotify. Please try again.",
          });
          return;
        }
        res.json({
          songRequest: true,
          query,
          songs,
          content: songs.length
            ? `Here are ${songs.length} songs for "${query}". Choose a 30-second part, then save the ones you like.`
            : `I couldn't find songs for "${query}". Try describing the mood differently.`,
        });
        return;
      }
    }

    // Generate Text
    const textResponse = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "openai/gpt-oss-120b",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You are a social media copywriter. Write social media posts from the user's ideas and revise them when the user asks for changes.
      Always reply with the complete post (never just the changed part), including relevant hashtags.
      Format every response as JSON with "content" and "imagePrompt" fields.
      The "imagePrompt" should be a highly descriptive prompt for an image generator that complements the post.`,
          },
          ...(Array.isArray(history) ? history : [])
            .filter(
              (m: any) =>
                ["user", "assistant"].includes(m?.role) &&
                typeof m.content === "string",
            )
            .slice(-20)
            .map((m: any) => ({
              role: m.role,
              content:
                m.role === "assistant"
                  ? JSON.stringify({ content: m.content })
                  : m.content,
            })),
          {
            role: "user",
            content: `${prompt}\n\nTone: ${tone}.`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
      },
    );

    const rawText: string =
      textResponse.data.choices?.[0]?.message?.content || "";
    let content = "";
    let imagePrompt = prompt;

    try {
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      const data = jsonMatch
        ? JSON.parse(jsonMatch[0])
        : { content: rawText, imagePrompt: prompt };
      content = data.content;
      imagePrompt = data.imagePrompt || prompt;
    } catch (e) {
      content = rawText;
    }

    let mediaUrl = "";
    let imageError = "";
    if (generateImage === true) {
      try {
        // Pollinations.ai is free and needs no API key (limit: 1 image per 45s per network)
        const fetchImage = () =>
          axios.get(
            `https://image.pollinations.ai/prompt/${encodeURIComponent(imagePrompt.slice(0, 800))}`,
            {
              params: { width: 1024, height: 1024, nologo: true },
              responseType: "arraybuffer",
              timeout: 90000,
            },
          );
        const imageResponse = await fetchImage().catch((err) => {
          if (err?.response?.status !== 503) throw err;
          return new Promise((r) => setTimeout(r, 3000)).then(fetchImage);
        });

        // Host the generated image on Cloudinary and keep the public link
        const mimeType = String(
          imageResponse.headers["content-type"] || "image/jpeg",
        );
        mediaUrl = await uploadImage(Buffer.from(imageResponse.data), mimeType);
      } catch (err: any) {
        console.error("Image generation failed:", err?.message || err);
        imageError = [402, 429].includes(err?.response?.status)
          ? "Free image limit reached (1 image every 45 seconds). Please wait a moment and try again."
          : !err?.response && err?.message
            ? err.message
            : "Image generation failed. Please try again.";
      }
    }

    // Save generation to DB
    const generation = await Generation.create({
      user: req.user._id,
      prompt,
      content,
      mediaUrl,
      mediaType: mediaUrl ? "image" : undefined,
      tone,
    });
    const query = String(songQuery || prompt).slice(0, 100);
    let songs: any[] = [];
    let songError = "";
    try {
      songs = await searchSpotifyTracks(query, 10);
    } catch (err: any) {
      songError = err?.message?.startsWith("Spotify credentials")
        ? err.message
        : "Could not fetch songs from Spotify. Please try again.";
    }
    res.json({
      ...generation.toObject(),
      imageError,
      songs,
      query,
      songError,
      ...(songQuery && { songRequest: true }),
    });
  } catch (error: any) {
    res.status(500).json({ message: error?.message || "Server error" });
  }
};

// Search songs for the composer modal
// GET /api/posts/songs/search
export const searchSongs = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const query = String(req.query.q || "").trim();
    const generationId = String(req.query.generationId || "");
    if (!generationId) {
      res.status(400).json({
        message: "Generate a post first, then search for songs.",
      });
      return;
    }
    const generation = await Generation.findOne({
      _id: generationId,
      user: req.user._id,
    });
    if (!generation) {
      res.status(404).json({
        message: "Generate a post first, then search for songs.",
      });
      return;
    }
    if (!query) {
      res.json([]);
      return;
    }
    const songs = await searchSpotifyTracks(query.slice(0, 100), 10, false);
    res.json(songs);
  } catch (error: any) {
    res.status(502).json({
      message: error?.message?.startsWith("Spotify credentials")
        ? error.message
        : "Could not search songs. Please try again.",
    });
  }
};

let defaultSongs: { tracks: any[]; expiresAt: number } = {
  tracks: [],
  expiresAt: 0,
};

// Default and searched songs for the Scheduler song picker
// GET /api/posts/songs
export const getSchedulerSongs = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const query = String(req.query.q || "").trim().slice(0, 100);
    if (query) {
      res.json(await searchSpotifyTracks(query, 10, false));
      return;
    }
    if (!defaultSongs.tracks.length || Date.now() > defaultSongs.expiresAt) {
      const year = new Date().getFullYear();
      const tracks = await searchSpotifyTracks(
        `genre:pop year:${year - 1}-${year}`,
        10,
        false,
      );
      defaultSongs = { tracks, expiresAt: Date.now() + 60 * 60 * 1000 };
    }
    res.json(defaultSongs.tracks);
  } catch (error: any) {
    res.status(502).json({
      message: error?.message?.startsWith("Spotify credentials")
        ? error.message
        : "Could not load songs. Please try again.",
    });
  }
};

// Attach selected songs to an existing post generation
// POST /api/posts/generations/songs
export const saveSongs = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { generationId, songs } = req.body;
    if (!Array.isArray(songs) || songs.length === 0) {
      res.status(400).json({ message: "Select at least one song." });
      return;
    }
    const generation = await Generation.findOne({
      _id: generationId,
      user: req.user._id,
    });
    if (!generation) {
      res.status(404).json({
        message: "Generate a post first, then save songs onto it.",
      });
      return;
    }
    const updated = await Generation.findOneAndUpdate(
      { _id: generationId, user: req.user._id },
      { songs },
      { new: true },
    );
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ message: error?.message || "Server error" });
  }
};

// Get generations
// GET /api/posts/generations
export const getGenerations = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const generations = await Generation.find({ user: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(generations);
  } catch (error: any) {
    res.status(500).json({ message: error?.message || "Server error" });
  }
};

// Get posts
// GET /api/posts
export const getPosts = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const posts = await Post.find({ user: req.user._id });
    res.json(posts);
  } catch (error: any) {
    res.status(500).json({ message: error?.message || "Server error" });
  }
};

// Schedule posts
// POST /api/posts
export const schedulePost = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { content, platforms, scheduledFor, status, songs } = req.body;

    // Parse platforms if it comes as a stringified array from FormData
    let parsedPlatforms = platforms;
    if (typeof platforms === "string") {
      try {
        parsedPlatforms = JSON.parse(platforms);
      } catch (e) {
        parsedPlatforms = platforms.split(",");
      }
    }

    let mediaUrl: string | undefined = req.body.mediaUrl;
    let mediaType: "image" | "video" | undefined = req.body.mediaType;

    if (req.file) {
      mediaUrl = await saveMedia(req.file.buffer, req.file.mimetype);
      mediaType = req.file.mimetype.startsWith("video") ? "video" : "image";
    }

    const parsedSongs = typeof songs === "string" ? JSON.parse(songs) : songs;

    const post = await Post.create({
      user: req.user._id,
      content,
      platforms: parsedPlatforms,
      mediaUrl,
      mediaType,
      songs: Array.isArray(parsedSongs) ? parsedSongs : [],
      scheduledFor,
      status,
    });
    res.status(201).json(post);
  } catch (error: any) {
    res.status(500).json({ message: error?.message || "Server error" });
  }
};
