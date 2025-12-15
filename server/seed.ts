import { storage } from "./storage";
import { db } from "./db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";

const MOCK_USER_ID = "demo-user-123";

export async function seedDatabase() {
  try {
    console.log("Seeding database...");

    // Create demo user if doesn't exist
    const existingUser = await storage.getUser(MOCK_USER_ID);
    if (!existingUser) {
      await db.insert(users).values({
        id: MOCK_USER_ID,
        username: "demo",
        password: "demo", // In production, hash this
      });
      console.log("Created demo user");
    }

    // Check if already seeded
    const existingProfile = await storage.getBrandProfile(MOCK_USER_ID);
    if (existingProfile) {
      console.log("Database already seeded, skipping...");
      return;
    }

    // Seed Brand Profile
    await storage.upsertBrandProfile({
      userId: MOCK_USER_ID,
      name: "Lumina Organics",
      industry: "D2C (Beauty)",
      website: "https://lumina.in",
      tagline: "Ayurveda meets Modern Science",
      description: "We make clean, effective skincare for the modern Indian woman using traditional ingredients backed by science.",
      languages: ["English", "Hindi", "Hinglish"],
      icp: "Women aged 22-35 in Tier 1 & 2 cities looking for safe, effective skincare.",
      products: ["Vitamin C Serum", "Night Repair Cream", "Glow Face Wash"],
      offers: ["Buy 2 Get 1 Free", "Flat 20% First Order"],
      toneFormal: 20,
      tonePlayful: 70,
      toneStorytelling: 80,
      toneEmojis: 90,
      writingSamples: [
        "Get your festive glow on! ✨ Flat 40% OFF on all kits.",
        "Want that festive glow? Our Vitamin C Serum is packed with pure goodness.",
      ],
    });

    // Seed Content Ideas
    const ideas = [
      {
        userId: MOCK_USER_ID,
        title: "Diwali Glow Kit Launch",
        description: "Announce the new festive bundle with 3 products.",
        offerTag: "Diwali Sale",
        channel: ["instagram", "whatsapp"],
        language: "Hinglish",
        tags: ["new launch", "festival offer"],
      },
      {
        userId: MOCK_USER_ID,
        title: "How to layer serums?",
        description: "Educational reel showing AM/PM routine.",
        channel: ["instagram"],
        language: "English",
        tags: ["how-to", "educational"],
      },
      {
        userId: MOCK_USER_ID,
        title: "Customer Testimonial - Riya",
        description: "Share Riya's before/after photos.",
        offerTag: "Social Proof",
        channel: ["instagram", "facebook"],
        language: "English",
        tags: ["testimonial"],
      },
    ];

    for (const idea of ideas) {
      await storage.createContentIdea(idea);
    }

    // Seed Content Library
    const content = [
      {
        userId: MOCK_USER_ID,
        title: "Diwali Sale Announcement",
        channel: "instagram",
        status: "published",
        content: "Get your festive glow on! ✨ Flat 40% OFF on all kits. Link in bio. #DiwaliSale #LuminaGlow",
        language: "Hinglish",
        type: "Offer post",
      },
      {
        userId: MOCK_USER_ID,
        title: "WhatsApp VIP Drop",
        channel: "whatsapp",
        status: "scheduled",
        content: "Hey VIPs! 🌟 Early access to our Diwali sale starts NOW. Shop before stock runs out: lumina.in/sale",
        language: "English",
        type: "WhatsApp broadcast",
      },
      {
        userId: MOCK_USER_ID,
        title: "Ingredient Spotlight: Turmeric",
        channel: "facebook",
        status: "draft",
        content: "Why we use Haldi in our night cream...",
        language: "Hindi",
        type: "Product post",
      },
    ];

    for (const item of content) {
      await storage.createContent(item);
    }

    // Seed Leads
    const leads = [
      {
        userId: MOCK_USER_ID,
        platform: "whatsapp",
        sender: "+91 98765 43210",
        text: "Hi, what is the price of the Vitamin C serum? Do you have COD available for Mumbai?",
        status: "new",
        intent: "high",
        type: "price_query",
        suggestedReply: "Hi! Our Vitamin C Serum is ₹899. Yes, we offer COD in Mumbai! 🚚 You can order here: lumina.in/vit-c",
      },
      {
        userId: MOCK_USER_ID,
        platform: "instagram",
        sender: "priya_styles",
        text: "Is this suitable for oily skin? I have acne prone skin.",
        status: "new",
        intent: "medium",
        type: "question",
        suggestedReply: "Hey Priya! Yes, it's oil-free and non-comedogenic, perfect for acne-prone skin. 💧",
      },
      {
        userId: MOCK_USER_ID,
        platform: "facebook",
        sender: "Anjali Gupta",
        text: "I placed an order #LUM882 yesterday but didn't get confirmation.",
        status: "new",
        intent: "high",
        type: "complaint",
        suggestedReply: "Hi Anjali, checking this for you right away. Please give us a moment.",
      },
      {
        userId: MOCK_USER_ID,
        platform: "instagram",
        sender: "glow_with_me",
        text: "Love the packaging! 😍 Collab?",
        status: "ignored",
        intent: "low",
        type: "interest",
      },
    ];

    for (const lead of leads) {
      await storage.createLead(lead);
    }

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}
