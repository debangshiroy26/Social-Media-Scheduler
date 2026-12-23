import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

// Generated and uploaded media is saved on the server and served at /uploads
export const uploadsDir = path.resolve("uploads");

const extensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/quicktime": ".mov",
};

export const saveMedia = async (
  data: Buffer,
  mimeType: string,
): Promise<string> => {
  await mkdir(uploadsDir, { recursive: true });
  const filename = `${randomUUID()}${extensions[mimeType] || ""}`;
  await writeFile(path.join(uploadsDir, filename), data);
  return `/uploads/${filename}`;
};
