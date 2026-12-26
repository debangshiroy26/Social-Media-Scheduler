import cron from "node-cron";
import { Post } from "../models/Post.js";
import { Account } from "../models/Account.js";
import zernio from "../config/zernio.js";
import { ActivityLog } from "../models/ActivityLog.js";

const PLATFORM_ALIASES: Record<string, string> = {
  facebook_page: "facebook",
  linkedin_page: "linkedin",
  instagram_business: "instagram",
  x: "twitter",
};

const normalizePlatform = (platform: string): string =>
  PLATFORM_ALIASES[platform] || platform;

let running = false;
export const initScheduler = () => {
  cron.schedule("*/5 * * * * *", async () => {
    if (running) return;
    running = true;
    try {
      const now = new Date();
      const postsToPublish = await Post.find({
        status: "scheduled",
        scheduledFor: { $lte: now },
      });
      for (const post of postsToPublish) {
        try {
          const accountPlatformValues = Array.from(
            new Set(
              post.platforms.flatMap((platform) => [
                platform,
                normalizePlatform(platform),
              ]),
            ),
          );
          const accounts = await Account.find({
            user: post.user,
            platform: { $in: accountPlatformValues as any },
            status: "connected",
            zernioAccountId: { $exists: true },
          });

          const unresolvedPlatforms = post.platforms.filter((platform) => {
            const normalizedPlatform = normalizePlatform(platform);
            return !accounts.some(
              (account) =>
                account.platform === platform ||
                normalizePlatform(account.platform) === normalizedPlatform,
            );
          });

          if (unresolvedPlatforms.length > 0) {
            console.error(
              `Cannot publish post ${post._id}; unresolved connected Zernio account(s) for: ${unresolvedPlatforms.join(", ")}`,
            );
            post.status = "failed";
            await post.save();
            continue;
          }

          const zernioPlatforms = accounts.map((acc) => ({
            platform: normalizePlatform(acc.platform) as any,
            accountId: acc.zernioAccountId!,
          }));

          const isPublicUrl =
            post.mediaUrl &&
            /^https?:\/\//i.test(post.mediaUrl) &&
            !post.mediaUrl.includes("localhost") &&
            !post.mediaUrl.includes("127.0.0.1");

          const payload = {
            content: post.content,
            publishNow: true,
            ...(isPublicUrl
              ? {
                  mediaItems: [
                    { type: post.mediaType || "image", url: post.mediaUrl },
                  ],
                }
              : {}),
            platforms: zernioPlatforms,
          };
          console.log(
            `Publishing post ${post._id} to Zernio with media: ${post.mediaUrl || "none"}`,
          );

          console.log(
            `[${new Date().toISOString()}] Picked up post ${post._id}`,
          );
          const response = await zernio.posts.createPost({ body: payload });
          console.log(
            `[${new Date().toISOString()}] Zernio finished ${post._id}`,
          );

          const publishedPost = (response.data as any)?.post || response.data;

          if (!publishedPost) {
            throw new Error("Failed to get post object from Zernio response");
          }

          console.log(
            `Zernio post created: ${publishedPost._id || publishedPost.id}`,
          );

          post.status = "published";
          await post.save();

          await ActivityLog.create({
            user: post.user,
            actionType: "POST_PUBLISHED",
            description: `Published post to ${accounts.map((a) => a.platform).join(", ")}`,
            relatedPost: post._id,
          });
        } catch (err: any) {
          console.error(
            `Failed to publish post ${post._id}:`,
            JSON.stringify(err?.response?.data || err?.message || err, null, 2),
          );
          post.status = "failed";
          await post.save();
        }
      }
      if (postsToPublish.length > 0) {
        console.log(
          `Evaluated ${postsToPublish.length} posts at ${now.toISOString()}`,
        );
      }
    } catch (error) {
      console.error("Error in scheduler:", error);
    } finally {
      running = false;
    }
  });
  console.log("Scheduler service initialized.");
};
