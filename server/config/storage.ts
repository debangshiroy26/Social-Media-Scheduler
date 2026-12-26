import path from "path";
import { uploadMedia } from "./cloudinary.js";

// Kept exported in case the server uses this path for legacy local uploads.
export const uploadsDir = path.resolve("uploads");

// Upload scheduled media to Cloudinary so publishing providers receive
// a publicly accessible HTTPS URL instead of a server-local /uploads path.
export const saveMedia = async (
  data: Buffer,
  mimeType: string,
): Promise<string> => {
  return uploadMedia(data, mimeType);
};
