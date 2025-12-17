import { storage } from "./storage";
import { db } from "./db";
import { users, competitorPosts } from "@shared/schema";
import { eq } from "drizzle-orm";

const MOCK_USER_ID = "demo-user-123";

export async function seedDatabase() {
  try {
    console.log("Seeding database...");

    // Create demo user if doesn't exist
    const existingUser = await storage.getUser(MOCK_USER_ID);
    if (!existingUser) {
      await db!.insert(users).values({
        id: MOCK_USER_ID,
        email: "demo@launchpadia.com",
        firstName: "Demo",
        lastName: "User",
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

    // Seed Competitor Posts (for Ideas page)
    await seedCompetitorPosts();

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

export async function seedCompetitorPosts() {
  try {
    // Check if competitor posts already exist
    const existingPosts = await db!.select().from(competitorPosts).limit(1);
    if (existingPosts.length > 0) {
      console.log("Competitor posts already seeded, skipping...");
      return;
    }

    const posts = [
      {
        brandName: "Mamaearth",
        brandHandle: "@maaborindiaofficial",
        platform: "instagram",
        postContent: "Your hair deserves the goodness of nature 🌿 Our Onion Hair Oil is packed with the power of red onion for stronger, thicker hair. No sulfates, no parabens - just pure care for your crowning glory! ✨ #MamaearthOnionOil #NaturalHairCare #HairGoals",
        likes: 45200,
        comments: 892,
        shares: 1250,
        industry: "D2C (Beauty)",
        language: "English",
        whyItWorked: "Emotional hook + ingredient focus + clear benefit. Addresses a common hair concern with natural solution.",
      },
      {
        brandName: "boAt",
        brandHandle: "@boat.lifestyle",
        platform: "instagram",
        postContent: "Bass drop ho ya Insta scroll 🎧 Boat Airdopes keep up with your vibe all day long! 40 hours of playtime, IPX4 water resistance - ye hai asli #BoAthead energy 🔥 Ab sound ke saath no compromise!",
        likes: 38500,
        comments: 1420,
        shares: 890,
        industry: "Consumer Electronics",
        language: "Hinglish",
        whyItWorked: "Hinglish resonates with Gen-Z. Product specs wrapped in lifestyle messaging. Strong hashtag community building.",
      },
      {
        brandName: "Licious",
        brandHandle: "@laboratorieslicious",
        platform: "instagram",
        postContent: "Weekend plans sorted! 🍗 Fresh chicken delivered to your door in under 2 hours. Farm to fork freshness, vacuum-packed for quality. Order now for Sunday BBQ! 🔥 Use code WEEKEND20 for 20% off. #LiciousFresh #MeatLovers",
        likes: 12800,
        comments: 456,
        shares: 234,
        industry: "Food & Beverage",
        language: "English",
        whyItWorked: "Urgency + discount code + weekend occasion. Clear value prop with delivery promise. Time-sensitive offer drives action.",
      },
      {
        brandName: "Sugar Cosmetics",
        brandHandle: "@sugarcosmetics",
        platform: "instagram",
        postContent: "POV: Aapka lipstick 8 hours baad bhi fresh hai 💄✨ Introducing our new Matte Attack Transferproof Lipstick - smudge-proof, kiss-proof, life-proof! 50 shades, sab ke liye kuch na kuch 💋 #SUGARCosmetics #MatteAttack #TransferproofLipstick",
        likes: 52100,
        comments: 2340,
        shares: 1890,
        industry: "D2C (Beauty)",
        language: "Hinglish",
        whyItWorked: "POV format trending on Reels. Pain point (lipstick fading) + solution. Variety (50 shades) suggests inclusivity.",
      },
      {
        brandName: "Wakefit",
        brandHandle: "@wakefitco",
        platform: "instagram",
        postContent: "Neend aachi toh din acha 😴 8 hours ki perfect neend ke liye Wakefit Orthopaedic Mattress. 100-night trial, 10-year warranty. Ab back pain ko bolo bye-bye! Free delivery + easy EMI available. #WakefitSleep #BetterSleep #MattressIndia",
        likes: 8900,
        comments: 234,
        shares: 156,
        industry: "Home & Furniture",
        language: "Hinglish",
        whyItWorked: "Health benefit focus. Risk-free trial builds trust. EMI option addresses price sensitivity. Regional language connect.",
      },
      {
        brandName: "The Whole Truth",
        brandHandle: "@thewholetruthfoods",
        platform: "instagram",
        postContent: "Reading food labels shouldn't require a PhD 🎓 That's why we put EVERYTHING on the front. No hidden sugars, no fake protein claims, no BS. Just real food for real people. Try our protein bars - only 6 ingredients you can actually pronounce! #CleanLabel #NoBS #TheWholeTruth",
        likes: 15600,
        comments: 678,
        shares: 890,
        industry: "Food & Beverage",
        language: "English",
        whyItWorked: "Anti-industry positioning. Transparency as USP. Humor (PhD joke) makes brand approachable. Educational + entertaining.",
      },
    ];

    for (const post of posts) {
      await db!.insert(competitorPosts).values(post);
    }

    console.log("Competitor posts seeded successfully!");
  } catch (error) {
    console.error("Error seeding competitor posts:", error);
    throw error;
  }
}
