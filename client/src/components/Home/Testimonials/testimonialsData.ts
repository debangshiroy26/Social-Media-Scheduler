import imgPriya from "../../../assets/hero/blazer-outdoor.jpg";
import imgMaya from "../../../assets/hero/cafe-lifestyle.jpg";
import imgSarah from "../../../assets/hero/fashion-street.jpg";

export interface DeckTestimonial {
  id: string;
  type: "text" | "video";
  name: string;
  role: string;
  quote: string;
  /** Expanded review displayed inside the click modal */
  fullReview: string;
  rating: number;
  date: string;
  platforms: string[];
  /** Cohesive refined editorial paper tone matching site theme */
  bg: string;
  /** Optional real image thumbnail for demo video cards */
  videoPoster?: string;
  videoDuration?: string;
  /** Resting horizontal offset in spacing units from center */
  restXUnits: number;
  /** Resting vertical offset (px) */
  restY: number;
  /** Resting rotation angle (deg) */
  restRotate: number;
  /** Resting stacking depth */
  restZ: number;
}

/**
 * Nine fictional demonstration testimonials shown as placeholder content
 * (six matte editorial quote cards + three clickable demo video cards).
 * Replace with verified customer feedback and recordings before launch.
 */
export const DECK_TESTIMONIALS: DeckTestimonial[] = [
  {
    id: "michael-chen",
    type: "text",
    name: "Michael Chen",
    role: "Founder @ Flowspace",
    quote:
      "Managing multiple social accounts used to consume so much time. Having everything in one workspace made publishing effortless.",
    fullReview:
      "Managing multiple social accounts used to consume so much time every single morning. Having our drafts, approvals, connected profiles, and publishing queue in one calm workspace made publishing significantly easier — our team saves hours every week without sacrificing consistency.",
    rating: 5,
    date: "Oct 2026",
    platforms: ["Instagram", "LinkedIn", "X"],
    bg: "#f2ede4",
    restXUnits: -3.6,
    restY: 14,
    restRotate: -6.2,
    restZ: 1,
  },
  {
    id: "priya-nair",
    type: "video",
    name: "Priya Nair",
    role: "Social Media Manager @ Brandnest",
    quote:
      "Planning and publishing across multiple platforms is finally organised. The scheduling workflow is incredibly convenient.",
    fullReview:
      "Planning and publishing content across multiple platforms is finally organised instead of scattered across spreadsheets and drafts folders. I can map out campaigns in advance, adjust captions per channel, and let the scheduler handle timing automatically.",
    rating: 5,
    date: "Oct 2026",
    platforms: ["Instagram", "Facebook", "LinkedIn"],
    bg: "#c97a67",
    videoPoster: imgPriya,
    videoDuration: "0:54",
    restXUnits: -2.7,
    restY: -10,
    restRotate: 3.4,
    restZ: 2,
  },
  {
    id: "tom-baxter",
    type: "text",
    name: "Tom Baxter",
    role: "Founder @ CreativeLoop",
    quote:
      "We used to switch between platforms constantly. Now our entire content workflow feels calm and connected.",
    fullReview:
      "We used to switch between four different apps just to get a single announcement live. Now our entire content workflow feels calm and connected — write once, adapt subtly for each audience, schedule, and verify from one dashboard.",
    rating: 4.5,
    date: "Sep 2026",
    platforms: ["X", "LinkedIn"],
    bg: "#9eb8a6",
    restXUnits: -1.8,
    restY: 10,
    restRotate: -3.2,
    restZ: 3,
  },
  {
    id: "elena-rossi",
    type: "text",
    name: "Elena Rossi",
    role: "Digital Marketing Lead @ Bloom Studio",
    quote:
      "The calendar makes content planning effortless. We prepare posts in advance and stay consistent every single week.",
    fullReview:
      "The calendar makes content planning effortless for our client launches. We can prepare posts weeks in advance, visualize what is going out on each channel, and maintain a steady, thoughtful publishing rhythm without last-minute rushing.",
    rating: 5,
    date: "Sep 2026",
    platforms: ["Instagram", "Facebook"],
    bg: "#c4b2be",
    restXUnits: -0.9,
    restY: -12,
    restRotate: 3.8,
    restZ: 4,
  },
  {
    id: "maya-lin",
    type: "video",
    name: "Maya Lin",
    role: "Head of Content @ Meridian",
    quote:
      "Our Sunday batching takes thirty minutes now. We write, preview, and queue an entire week across every channel.",
    fullReview:
      "Our Sunday batching takes thirty minutes now instead of half a weekend. We draft ideas with the AI Composer, refine captions to match our brand voice, attach visuals, and queue an entire week across every channel in one sitting.",
    rating: 5,
    date: "Oct 2026",
    platforms: ["Instagram", "LinkedIn", "X", "Facebook"],
    bg: "#3b322b",
    videoPoster: imgMaya,
    videoDuration: "1:05",
    restXUnits: 0,
    restY: 8,
    restRotate: -2.2,
    restZ: 5,
  },
  {
    id: "david-osei",
    type: "text",
    name: "David Osei",
    role: "Content Strategist @ Socialcraft",
    quote:
      "Managing multiple social accounts from one dashboard has made our daily publishing workflow much smoother.",
    fullReview:
      "Managing multiple social accounts from one dashboard has made our daily publishing workflow so much smoother. Seeing connected profiles, queued items, and live delivery status side by side keeps our strategy team focused on creative quality.",
    rating: 4.5,
    date: "Aug 2026",
    platforms: ["LinkedIn", "X", "Instagram"],
    bg: "#d9be9f",
    restXUnits: 0.9,
    restY: -10,
    restRotate: 3.2,
    restZ: 6,
  },
  {
    id: "lucas-ferreira",
    type: "text",
    name: "Lucas Ferreira",
    role: "Brand Lead @ Forma Lab",
    quote:
      "Having drafts, scheduling, and live status in one quiet place removed so much friction for our creative team.",
    fullReview:
      "Having drafts, scheduling, and live publishing status in one quiet, thoughtfully designed place removed so much friction for our creative studio. It actually feels enjoyable to open and plan a campaign.",
    rating: 5,
    date: "Sep 2026",
    platforms: ["Instagram", "LinkedIn"],
    bg: "#a9b7c4",
    restXUnits: 1.8,
    restY: 12,
    restRotate: -3.6,
    restZ: 7,
  },
  {
    id: "sarah-mitchell",
    type: "video",
    name: "Sarah Mitchell",
    role: "Founder @ The Content Studio",
    quote:
      "Simple, organised and genuinely useful. It has brought more structure to our social media publishing.",
    fullReview:
      "Simple, organised and genuinely useful — without bloated features we never touch. It has brought real structure to our social media publishing process and made collaborating across our small agency effortless.",
    rating: 5,
    date: "Oct 2026",
    platforms: ["Instagram", "Facebook", "X"],
    bg: "#c97a67",
    videoPoster: imgSarah,
    videoDuration: "1:12",
    restXUnits: 2.7,
    restY: -8,
    restRotate: 4.4,
    restZ: 8,
  },
  {
    id: "hannah-brooks",
    type: "text",
    name: "Hannah Brooks",
    role: "Creative Director @ Atelier North",
    quote:
      "Our launch days went from stressful checklists to calm mornings. Every post lands right on schedule.",
    fullReview:
      "Our launch days went from frantic manual checklists to calm mornings. Every post lands right on schedule across every platform, and we can check confirmation inside the activity log in seconds.",
    rating: 5,
    date: "Oct 2026",
    platforms: ["Instagram", "LinkedIn", "Facebook", "X"],
    bg: "#d4b97c",
    restXUnits: 3.6,
    restY: 10,
    restRotate: -5.4,
    restZ: 9,
  },
];
