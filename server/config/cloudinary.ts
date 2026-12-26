import { createHash } from "crypto";
import axios from "axios";

const cloudinaryConfig = () => {
  if (process.env.CLOUDINARY_URL) {
    const parsed = new URL(process.env.CLOUDINARY_URL);
    return {
      cloudName: parsed.hostname,
      apiKey: decodeURIComponent(parsed.username),
      apiSecret: decodeURIComponent(parsed.password),
    };
  }

  return {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
  };
};

export const uploadMedia = async (
  data: Buffer,
  mimeType: string,
): Promise<string> => {
  const { cloudName, apiKey, apiSecret } = cloudinaryConfig();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary credentials are missing. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to server/.env.",
    );
  }

  if (!mimeType.startsWith("image/") && !mimeType.startsWith("video/")) {
    throw new Error(`Unsupported media type: ${mimeType}`);
  }

  const resourceType = mimeType.startsWith("video/") ? "video" : "image";
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHash("sha1")
    .update(`timestamp=${timestamp}${apiSecret}`)
    .digest("hex");

  const body = new FormData();
  body.append("file", `data:${mimeType};base64,${data.toString("base64")}`);
  body.append("api_key", apiKey);
  body.append("timestamp", String(timestamp));
  body.append("signature", signature);

  try {
    const { data: uploaded } = await axios.post(
      `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
      body,
    );

    if (!uploaded?.secure_url) {
      throw new Error("Cloudinary did not return a public media URL.");
    }

    return uploaded.secure_url;
  } catch (err: any) {
    throw new Error(
      err?.response?.data?.error?.message ||
        err?.message ||
        "Cloudinary upload failed.",
    );
  }
};

// Kept for existing image-generation callers.
export const uploadImage = (data: Buffer, mimeType: string): Promise<string> =>
  uploadMedia(data, mimeType || "image/jpeg");
