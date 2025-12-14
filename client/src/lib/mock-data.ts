import { addDays, subDays, format } from "date-fns";

// Types
export interface Lead {
  id: string;
  platform: "linkedin" | "instagram" | "twitter" | "email";
  text: string;
  sender: string;
  date: string;
  status: "new" | "replied" | "ignored";
  intent: "high" | "medium" | "low";
  suggestedReply?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  channel: "linkedin" | "instagram" | "twitter" | "blog";
  status: "draft" | "scheduled" | "published";
  date?: string;
  content: string;
  language: string;
}

export interface ScheduleEntry {
  id: string;
  contentId: string;
  title: string;
  scheduledAt: string;
  channel: "linkedin" | "instagram" | "twitter" | "blog";
}

// Mock Data
export const SEED_LEADS: Lead[] = [
  {
    id: "1",
    platform: "linkedin",
    sender: "Rahul Sharma",
    text: "Hi, I saw your post about SaaS growth. We're looking for help with our B2B marketing. Are you open for a quick call?",
    date: subDays(new Date(), 1).toISOString(),
    status: "new",
    intent: "high",
    suggestedReply: "Hi Rahul, thanks for reaching out! I'd love to chat about your B2B marketing needs. How does Tuesday at 2 PM look for you?",
  },
  {
    id: "2",
    platform: "instagram",
    sender: "creative_studio_blr",
    text: "Love your recent reels! 🔥 collabor?",
    date: subDays(new Date(), 2).toISOString(),
    status: "replied",
    intent: "medium",
  },
  {
    id: "3",
    platform: "email",
    sender: "priya@startup.io",
    text: "Subject: Partnership Inquiry. Hi Team, we are a fintech startup based in Bangalore...",
    date: subDays(new Date(), 3).toISOString(),
    status: "new",
    intent: "high",
  },
  {
    id: "4",
    platform: "twitter",
    sender: "@tech_guru_99",
    text: "Is this tool available in Hindi?",
    date: subDays(new Date(), 0).toISOString(),
    status: "new",
    intent: "medium",
    suggestedReply: "Yes! LaunchPadia supports Hindi and many other Indian languages. You can switch the interface language in settings.",
  },
];

export const SEED_CONTENT: ContentItem[] = [
  {
    id: "1",
    title: "5 Tips for SaaS Founders in India",
    channel: "linkedin",
    status: "published",
    date: subDays(new Date(), 2).toISOString(),
    content: "Here are 5 tips for building a SaaS in India... #SaaS #India #Startup",
    language: "English",
  },
  {
    id: "2",
    title: "Diwali Offer Announcement",
    channel: "instagram",
    status: "scheduled",
    date: addDays(new Date(), 2).toISOString(),
    content: "Happy Diwali! 🪔 Get 50% off on all plans this week.",
    language: "Hinglish",
  },
  {
    id: "3",
    title: "Why Content Marketing Matters",
    channel: "blog",
    status: "draft",
    content: "Content marketing is the backbone of organic growth...",
    language: "English",
  },
  {
    id: "4",
    title: "Startup Myths vs Reality",
    channel: "twitter",
    status: "scheduled",
    date: addDays(new Date(), 1).toISOString(),
    content: "Myth: You need funding to start. Reality: Bootstrapping teaches you discipline. 🚀",
    language: "English",
  },
];

export const UPCOMING_SCHEDULE: ScheduleEntry[] = [
  {
    id: "s1",
    contentId: "4",
    title: "Startup Myths vs Reality",
    scheduledAt: addDays(new Date(), 1).toISOString(),
    channel: "twitter",
  },
  {
    id: "s2",
    contentId: "2",
    title: "Diwali Offer Announcement",
    scheduledAt: addDays(new Date(), 2).toISOString(),
    channel: "instagram",
  },
];

export const BRAND_PROFILE = {
  name: "LaunchPadia Demo",
  industry: "SaaS",
  website: "https://launchpadia.com",
  tagline: "Growth workspace for Indian founders",
  description: "We help Indian founders and creators grow their online presence with multilingual tools.",
  languages: ["English", "Hindi", "Hinglish"],
  tone: {
    formal: 60, // 0-100
    playful: 40,
    storytelling: 80,
    emojis: 70,
  },
};

export const INSIGHTS_DATA = [
  { name: "Mon", followers: 120, engagement: 240 },
  { name: "Tue", followers: 132, engagement: 300 },
  { name: "Wed", followers: 145, engagement: 280 },
  { name: "Thu", followers: 160, engagement: 450 },
  { name: "Fri", followers: 178, engagement: 400 },
  { name: "Sat", followers: 190, engagement: 380 },
  { name: "Sun", followers: 210, engagement: 500 },
];
