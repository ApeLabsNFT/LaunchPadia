import { addDays, subDays, format } from "date-fns";

// Types
export interface Lead {
  id: string;
  platform: "linkedin" | "instagram" | "twitter" | "whatsapp" | "facebook";
  text: string;
  sender: string;
  date: string;
  status: "new" | "replied" | "ignored";
  intent: "high" | "medium" | "low";
  type: "question" | "interest" | "price_query" | "complaint" | "availability";
  suggestedReply?: string;
  sourceUrl?: string;
}

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  offerTag?: string;
  channel: string[];
  language: string;
  tags: string[];
}

export interface ContentItem {
  id: string;
  title: string;
  channel: "linkedin" | "instagram" | "twitter" | "blog" | "whatsapp" | "facebook";
  status: "draft" | "scheduled" | "published";
  date?: string;
  content: string;
  language: string;
  type?: string;
}

export interface ScheduleEntry {
  id: string;
  contentId: string;
  title: string;
  scheduledAt: string;
  channel: "linkedin" | "instagram" | "twitter" | "blog" | "whatsapp" | "facebook";
}

// Mock Data - D2C Brand: "Lumina Organics" (Skincare)
export const SEED_LEADS: Lead[] = [
  {
    id: "1",
    platform: "whatsapp",
    sender: "+91 98765 43210",
    text: "Hi, what is the price of the Vitamin C serum? Do you have COD available for Mumbai?",
    date: subDays(new Date(), 0).toISOString(),
    status: "new",
    intent: "high",
    type: "price_query",
    suggestedReply: "Hi! Our Vitamin C Serum is ₹899. Yes, we offer COD in Mumbai! 🚚 You can order here: lumina.in/vit-c",
  },
  {
    id: "2",
    platform: "instagram",
    sender: "priya_styles",
    text: "Is this suitable for oily skin? I have acne prone skin.",
    date: subDays(new Date(), 1).toISOString(),
    status: "new",
    intent: "medium",
    type: "question",
    suggestedReply: "Hey Priya! Yes, it's oil-free and non-comedogenic, perfect for acne-prone skin. 💧",
  },
  {
    id: "3",
    platform: "facebook",
    sender: "Anjali Gupta",
    text: "I placed an order #LUM882 yesterday but didn't get confirmation.",
    date: subDays(new Date(), 2).toISOString(),
    status: "new",
    intent: "high",
    type: "complaint",
    suggestedReply: "Hi Anjali, checking this for you right away. Please give us a moment.",
  },
  {
    id: "4",
    platform: "instagram",
    sender: "glow_with_me",
    text: "Love the packaging! 😍 Collab?",
    date: subDays(new Date(), 3).toISOString(),
    status: "ignored",
    intent: "low",
    type: "interest",
  },
];

export const SEED_IDEAS: ContentIdea[] = [
  {
    id: "i1",
    title: "Diwali Glow Kit Launch",
    description: "Announce the new festive bundle with 3 products.",
    offerTag: "Diwali Sale",
    channel: ["instagram", "whatsapp"],
    language: "Hinglish",
    tags: ["new launch", "festival offer"],
  },
  {
    id: "i2",
    title: "How to layer serums?",
    description: "Educational reel showing AM/PM routine.",
    channel: ["instagram"],
    language: "English",
    tags: ["how-to", "educational"],
  },
  {
    id: "i3",
    title: "Customer Testimonial - Riya",
    description: "Share Riya's before/after photos.",
    offerTag: "Social Proof",
    channel: ["instagram", "facebook"],
    language: "English",
    tags: ["testimonial"],
  },
];

export const SEED_CONTENT: ContentItem[] = [
  {
    id: "1",
    title: "Diwali Sale Announcement",
    channel: "instagram",
    status: "published",
    date: subDays(new Date(), 2).toISOString(),
    content: "Get your festive glow on! ✨ Flat 40% OFF on all kits. Link in bio. #DiwaliSale #LuminaGlow",
    language: "Hinglish",
    type: "Offer post",
  },
  {
    id: "2",
    title: "WhatsApp VIP Drop",
    channel: "whatsapp",
    status: "scheduled",
    date: addDays(new Date(), 1).toISOString(),
    content: "Hey VIPs! 🌟 Early access to our Diwali sale starts NOW. Shop before stock runs out: lumina.in/sale",
    language: "English",
    type: "WhatsApp broadcast",
  },
  {
    id: "3",
    title: "Ingredient Spotlight: Turmeric",
    channel: "facebook",
    status: "draft",
    content: "Why we use Haldi in our night cream...",
    language: "Hindi",
    type: "Product post",
  },
];

export const UPCOMING_SCHEDULE: ScheduleEntry[] = [
  {
    id: "s1",
    contentId: "2",
    title: "WhatsApp VIP Drop",
    scheduledAt: addDays(new Date(), 1).toISOString(),
    channel: "whatsapp",
  },
  {
    id: "s2",
    contentId: "4",
    title: "Weekend Flash Sale",
    scheduledAt: addDays(new Date(), 3).toISOString(),
    channel: "instagram",
  },
];

export const BRAND_PROFILE = {
  name: "Lumina Organics",
  industry: "D2C (Beauty)",
  website: "https://lumina.in",
  tagline: "Ayurveda meets Modern Science",
  description: "We make clean, effective skincare for the modern Indian woman using traditional ingredients backed by science.",
  languages: ["English", "Hindi", "Hinglish"],
  icp: "Women aged 22-35 in Tier 1 & 2 cities looking for safe, effective skincare.",
  products: ["Vitamin C Serum", "Night Repair Cream", "Glow Face Wash"],
  offers: ["Buy 2 Get 1 Free", "Flat 20% First Order"],
  tone: {
    formal: 20, // 0-100
    playful: 70,
    storytelling: 80,
    emojis: 90,
  },
};

export const INSIGHTS_DATA = [
  { name: "Mon", followers: 120, engagement: 240, sales: 12 },
  { name: "Tue", followers: 132, engagement: 300, sales: 15 },
  { name: "Wed", followers: 145, engagement: 280, sales: 18 },
  { name: "Thu", followers: 160, engagement: 450, sales: 25 },
  { name: "Fri", followers: 178, engagement: 400, sales: 22 },
  { name: "Sat", followers: 190, engagement: 380, sales: 30 },
  { name: "Sun", followers: 210, engagement: 500, sales: 45 },
];
