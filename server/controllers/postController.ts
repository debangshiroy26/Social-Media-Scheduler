import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware.js";
import axios from "axios";
import { cloudinary } from "../config/cloudinary.js";
import { Generation } from "../models/Generation.js";
import { Post } from "../models/Post.js";

// Generate post
// POST /api/posts/generate
export const generatePost = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { prompt, tone, generateImage, history = [] } = req.body;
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

        // Upload to Cloudinary for persistence
        const base64 = Buffer.from(imageResponse.data).toString("base64");
        const uploadResult = await cloudinary.uploader.upload(
          `data:${imageResponse.headers["content-type"] || "image/jpeg"};base64,${base64}`,
          { folder: "ai-generations" },
        );
        mediaUrl = uploadResult.secure_url;
      } catch (err: any) {
        console.error("Image generation failed:", err?.message || err);
        imageError = [402, 429].includes(err?.response?.status)
          ? "Free image limit reached (1 image every 45 seconds). Please wait a moment and try again."
          : err?.http_code === 403
            ? "Image was created, but Cloudinary refused the upload: your Cloudinary API key has no upload permission."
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
    res.json({ ...generation.toObject(), imageError });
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
    const { content, platforms, scheduledFor, status } = req.body;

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
      const result = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "auto",
            folder: "social-scheduler",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );
        stream.end(req.file!.buffer);
      });
      mediaUrl = result.secure_url;
      mediaType = result.resource_type === "video" ? "video" : "image";
    }

    const post = await Post.create({
      user: req.user._id,
      content,
      platforms: parsedPlatforms,
      mediaUrl,
      mediaType,
      scheduledFor,
      status,
    });
    res.status(201).json(post);
  } catch (error: any) {
    res.status(500).json({ message: error?.message || "Server error" });
  }
};
