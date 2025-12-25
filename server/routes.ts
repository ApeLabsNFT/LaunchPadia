import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import Razorpay from "razorpay";
import crypto from "crypto";
import { storage } from "./storage";
import { setupCustomAuth, isAuthenticated } from "./customAuth";
import { generateWithAI } from "./aiClient";

// Lazy initialization of Razorpay to ensure env vars are loaded
let razorpayInstance: Razorpay | null = null;

function getRazorpay(): Razorpay {
  if (!razorpayInstance) {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    
    if (!keyId || !keySecret) {
      throw new Error("Razorpay credentials not configured");
    }
    
    razorpayInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  }
  return razorpayInstance;
}

// Pricing configuration
const PRICING = {
  INR: { amount: 99900, currency: "INR", display: "₹999" }, // Amount in paise
  USD: { amount: 1500, currency: "USD", display: "$15" },    // Amount in cents
};
import { 
  insertBrandProfileSchema,
  insertContentIdeaSchema,
  insertContentLibrarySchema,
  insertScheduledContentSchema,
  insertLeadSchema,
  insertCompetitorPostSchema,
  insertSavedIdeaSchema
} from "@shared/schema";

function getUserId(req: Request): string {
  // Custom auth stores user object directly on request
  const user = (req as any).user;
  return user?.id;
}

// Credit limits by plan
const CREDIT_LIMITS = {
  free: 30,
  pro: 240
};

async function checkAndDecrementCredits(userId: string): Promise<{ allowed: boolean; error?: string; creditsRemaining?: number }> {
  // Reset credits if needed (monthly reset)
  await storage.resetCreditsIfNeeded(userId);
  
  const { creditsUsed, plan } = await storage.getUserCredits(userId);
  const limit = CREDIT_LIMITS[plan as keyof typeof CREDIT_LIMITS] || CREDIT_LIMITS.free;
  
  if (creditsUsed >= limit) {
    return { 
      allowed: false, 
      error: "credits_exhausted",
      creditsRemaining: 0
    };
  }
  
  // Increment credits used
  await storage.incrementCreditsUsed(userId);
  
  return { 
    allowed: true, 
    creditsRemaining: limit - creditsUsed - 1
  };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Health check endpoint (no auth required)
  app.get('/api/health', async (_req, res) => {
    try {
      const dbHealthy = await storage.checkDatabaseConnection();
      res.json({ 
        ok: true, 
        database: dbHealthy ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(503).json({ 
        ok: false, 
        database: 'error',
        timestamp: new Date().toISOString()
      });
    }
  });

  // Setup custom LaunchPadia authentication
  await setupCustomAuth(app);
  
  // Brand Profile Routes
  app.get("/api/brand-profile", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const profile = await storage.getBrandProfile(userId);
      res.json(profile || null);
    } catch (error) {
      console.error("Error fetching brand profile:", error);
      res.status(500).json({ error: "Failed to fetch brand profile" });
    }
  });

  app.post("/api/brand-profile", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const validated = insertBrandProfileSchema.parse({ ...req.body, userId });
      const profile = await storage.upsertBrandProfile(validated);
      res.json(profile);
    } catch (error) {
      console.error("Error saving brand profile:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  // Credits API endpoint
  app.get("/api/credits", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      await storage.resetCreditsIfNeeded(userId);
      const { creditsUsed, plan, creditsResetAt } = await storage.getUserCredits(userId);
      const limit = CREDIT_LIMITS[plan as keyof typeof CREDIT_LIMITS] || CREDIT_LIMITS.free;
      
      res.json({
        creditsUsed,
        creditsLimit: limit,
        creditsRemaining: Math.max(0, limit - creditsUsed),
        plan,
        creditsResetAt
      });
    } catch (error) {
      console.error("Error fetching credits:", error);
      res.status(500).json({ error: "Failed to fetch credits" });
    }
  });

  // User Progress API (for FTUX)
  app.get("/api/user-progress", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching user progress:", error);
      res.status(500).json({ error: "Failed to fetch user progress" });
    }
  });

  app.post("/api/user-progress/welcome-seen", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      await storage.markWelcomeSeen(userId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking welcome seen:", error);
      res.status(500).json({ error: "Failed to update progress" });
    }
  });

  // Competitor Posts / Ideas API
  app.get("/api/competitor-posts", isAuthenticated, async (req, res) => {
    try {
      const { platform, language, industry } = req.query;
      const posts = await storage.getCompetitorPosts({
        platform: platform as string | undefined,
        language: language as string | undefined,
        industry: industry as string | undefined
      });
      res.json(posts);
    } catch (error) {
      console.error("Error fetching competitor posts:", error);
      res.status(500).json({ error: "Failed to fetch competitor posts" });
    }
  });

  // In-memory cache for generated ideas (per industry)
  const ideasCache: Map<string, { ideas: any[]; generatedAt: Date }> = new Map();
  const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

  app.get("/api/generate-ideas", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const { refresh } = req.query;
      
      // Get user's brand profile for industry
      const brandProfile = await storage.getBrandProfile(userId);
      const industry = brandProfile?.industry || "General D2C";
      
      // Check cache first (unless refresh requested)
      const cacheKey = industry.toLowerCase().replace(/\s+/g, "_");
      const cached = ideasCache.get(cacheKey);
      
      // Get refresh limit info for response
      const refreshInfo = await storage.getIdeasRefreshInfo(userId);
      const refreshLimitCheck = await storage.canRefreshIdeas(userId);
      
      if (cached && !refresh && (Date.now() - cached.generatedAt.getTime()) < CACHE_TTL_MS) {
        return res.json({ 
          ideas: cached.ideas, 
          fromCache: true, 
          industry,
          refreshLimitInfo: {
            canRefresh: refreshLimitCheck.allowed,
            remaining: refreshLimitCheck.remaining,
            reason: refreshLimitCheck.reason,
            plan: refreshInfo.plan
          }
        });
      }
      
      // If refresh requested, check refresh limits
      if (refresh) {
        if (!refreshLimitCheck.allowed) {
          // Return cached data with limit message
          if (cached) {
            return res.json({ 
              ideas: cached.ideas, 
              fromCache: true, 
              industry,
              refreshLimitReached: true,
              refreshLimitInfo: {
                canRefresh: false,
                remaining: 0,
                reason: refreshLimitCheck.reason,
                plan: refreshInfo.plan
              }
            });
          }
          return res.status(429).json({ 
            error: "refresh_limit_reached",
            message: refreshLimitCheck.reason || "Refresh limit reached"
          });
        }
      }
      
      // Check credits before making AI call
      const creditCheck = await checkAndDecrementCredits(userId);
      if (!creditCheck.allowed) {
        // If no credits but have cached data, return that
        if (cached) {
          return res.json({ 
            ideas: cached.ideas, 
            fromCache: true, 
            industry, 
            creditsExhausted: true,
            refreshLimitInfo: {
              canRefresh: refreshLimitCheck.allowed,
              remaining: refreshLimitCheck.remaining,
              plan: refreshInfo.plan
            }
          });
        }
        return res.status(402).json({ 
          error: "credits_exhausted",
          message: "You've used all your AI credits for this month. Upgrade to Pro for more credits."
        });
      }
      
      // Track refresh usage after successful credit check
      if (refresh) {
        await storage.trackIdeasRefresh(userId);
      }
      
      const systemPrompt = `You are an expert Indian D2C marketing analyst who studies top-performing social media content from successful brands. Generate realistic, insightful competitor post examples that can inspire content creation.`;
      
      const userPrompt = `Generate 6 trending social media post examples from successful brands in the "${industry}" industry in India. These should be realistic examples that look like actual high-performing posts.

For each post, provide:
1. brandName: A realistic Indian brand name (can be fictional but believable)
2. brandHandle: Instagram handle (e.g., @brandname)
3. platform: "instagram" 
4. postContent: The actual post caption (150-250 characters, include emojis and hashtags)
5. likes: Realistic engagement number (5000-80000)
6. comments: Realistic comment count (100-3000)
7. shares: Realistic share count (50-2000)
8. language: "English" or "Hinglish"
9. whyItWorked: Brief analysis (1-2 sentences) explaining why this post format works

Mix of content types: product launches, offers/sales, educational content, user testimonials, behind-the-scenes, trending/meme-style.

Respond ONLY with a valid JSON array, no markdown or explanation:
[
  {
    "brandName": "...",
    "brandHandle": "@...",
    "platform": "instagram",
    "postContent": "...",
    "likes": 12500,
    "comments": 450,
    "shares": 230,
    "language": "Hinglish",
    "whyItWorked": "..."
  }
]`;

      const result = await generateWithAI({ systemPrompt, userPrompt });
      
      if (result.error) {
        console.error("AI generation error:", result.error);
        // Return cached data if available
        if (cached) {
          return res.json({ 
            ideas: cached.ideas, 
            fromCache: true, 
            industry, 
            error: result.error,
            refreshLimitInfo: {
              canRefresh: refreshLimitCheck.allowed,
              remaining: refreshLimitCheck.remaining,
              reason: refreshLimitCheck.reason,
              plan: refreshInfo.plan
            }
          });
        }
        return res.status(500).json({ error: result.error });
      }
      
      try {
        // Parse AI response
        const parsedIdeas = JSON.parse(result.content.replace(/```json\n?|\n?```/g, "").trim());
        
        // Add temporary IDs for frontend use (not persisted until user saves)
        const ideasWithIds = parsedIdeas.map((idea: any, index: number) => ({
          id: `temp-${cacheKey}-${Date.now()}-${index}`,
          brandName: idea.brandName,
          brandHandle: idea.brandHandle,
          platform: idea.platform || "instagram",
          postContent: idea.postContent,
          postUrl: null,
          likes: idea.likes || 0,
          comments: idea.comments || 0,
          shares: idea.shares || 0,
          industry: industry,
          language: idea.language || "English",
          whyItWorked: idea.whyItWorked,
          isAiGenerated: true,
          createdAt: new Date().toISOString()
        }));
        
        // Cache the results (with temporary IDs)
        ideasCache.set(cacheKey, { ideas: ideasWithIds, generatedAt: new Date() });
        
        // Get updated refresh limit info after tracking
        const updatedRefreshInfo = await storage.getIdeasRefreshInfo(userId);
        const updatedRefreshCheck = await storage.canRefreshIdeas(userId);
        
        res.json({ 
          ideas: ideasWithIds, 
          fromCache: false, 
          industry, 
          creditsRemaining: creditCheck.creditsRemaining,
          refreshLimitInfo: {
            canRefresh: updatedRefreshCheck.allowed,
            remaining: updatedRefreshCheck.remaining,
            reason: updatedRefreshCheck.reason,
            plan: updatedRefreshInfo.plan
          }
        });
      } catch (parseError) {
        console.error("Failed to parse AI response:", result.content);
        if (cached) {
          return res.json({ 
            ideas: cached.ideas, 
            fromCache: true, 
            industry, 
            parseError: true,
            refreshLimitInfo: {
              canRefresh: refreshLimitCheck.allowed,
              remaining: refreshLimitCheck.remaining,
              reason: refreshLimitCheck.reason,
              plan: refreshInfo.plan
            }
          });
        }
        return res.status(500).json({ error: "Failed to parse AI response" });
      }
    } catch (error) {
      console.error("Error generating ideas:", error);
      res.status(500).json({ error: "Failed to generate ideas" });
    }
  });

  app.get("/api/saved-ideas", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const ideas = await storage.getSavedIdeas(userId);
      res.json(ideas);
    } catch (error) {
      console.error("Error fetching saved ideas:", error);
      res.status(500).json({ error: "Failed to fetch saved ideas" });
    }
  });

  app.post("/api/saved-ideas", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      let { competitorPostId, ideaContent } = req.body;
      const originalTempId = competitorPostId;
      
      // If it's a temp ID (AI-generated idea), persist it first
      if (competitorPostId?.startsWith('temp-') && ideaContent) {
        const persistedPost = await storage.createCompetitorPost({
          brandName: ideaContent.brandName,
          brandHandle: ideaContent.brandHandle,
          platform: ideaContent.platform || "instagram",
          postContent: ideaContent.postContent,
          likes: ideaContent.likes || 0,
          comments: ideaContent.comments || 0,
          shares: ideaContent.shares || 0,
          industry: ideaContent.industry,
          language: ideaContent.language || "English",
          whyItWorked: ideaContent.whyItWorked
        });
        competitorPostId = persistedPost.id;
        
        // Update the cache to replace the temp ID with the persisted ID
        const cacheKey = (ideaContent.industry || "general").toLowerCase().replace(/\s+/g, "_");
        const cached = ideasCache.get(cacheKey);
        if (cached) {
          cached.ideas = cached.ideas.map((idea: any) => 
            idea.id === originalTempId ? { ...idea, id: persistedPost.id } : idea
          );
        }
      }
      
      const validated = insertSavedIdeaSchema.parse({ competitorPostId, userId });
      const idea = await storage.saveIdea(validated);
      // Return the saved idea with the persisted ID (for frontend to update its state)
      res.json({ ...idea, persistedId: competitorPostId, originalTempId });
    } catch (error) {
      console.error("Error saving idea:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.delete("/api/saved-ideas/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteSavedIdea(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting saved idea:", error);
      res.status(500).json({ error: "Failed to delete saved idea" });
    }
  });

  // AI Content Generation Route
  app.post("/api/generate-content", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const { contentType, language, topic, platform, customPrompt } = req.body;
      
      // Check credits before making AI call
      const creditCheck = await checkAndDecrementCredits(userId);
      if (!creditCheck.allowed) {
        return res.status(402).json({ 
          error: "credits_exhausted",
          message: "You've used all your AI credits for this month. Upgrade to Pro for more credits."
        });
      }
      
      // Get brand profile for context
      const brandProfile = await storage.getBrandProfile(userId);
      
      if (!brandProfile) {
        return res.status(400).json({ error: "Please complete brand onboarding first" });
      }

      // Build system prompt with brand context
      const systemPrompt = `You are a marketing content creator for ${brandProfile.name}, a ${brandProfile.industry} brand.
      
Brand Description: ${brandProfile.description || "Not provided"}
Products/Services: ${brandProfile.products?.join(", ") || "Not specified"}
Current Offers: ${brandProfile.offers?.join(", ") || "None"}
Target Languages: ${brandProfile.languages?.join(", ") || "English"}
Tone: ${(brandProfile.toneFormal ?? 50) > 50 ? "More formal" : "More casual"}, ${(brandProfile.tonePlayful ?? 50) > 50 ? "playful" : "serious"}, ${(brandProfile.toneStorytelling ?? 50) > 50 ? "storytelling style" : "direct"}${(brandProfile.toneEmojis ?? 50) > 50 ? ", uses emojis" : ""}

IMPORTANT: Generate all content ENTIRELY in ${language || "English"} language.
${language === "Hinglish" ? "For Hinglish, naturally mix Hindi and English words/phrases as spoken by urban Indians." : ""}
${language && language !== "English" && language !== "Hinglish" ? `Write in ${language} script and language. Use native ${language} expressions and idioms that resonate with speakers.` : ""}

Your content should:
- Sound authentic to the brand voice
- Be optimized for ${platform || "social media"}
- Use ${language || "English"} naturally throughout the entire response
- Be commerce-focused and drive engagement/sales
- Be concise and impactful`;

      // Build user prompt based on content type
      let userPrompt = "";
      if (customPrompt) {
        userPrompt = customPrompt;
      } else {
        switch (contentType) {
          case "product_post":
            userPrompt = `Create a compelling ${platform || "Instagram"} post about ${topic || "our products"}. Include a hook, key benefits, and a call-to-action. Keep it under 200 words.`;
            break;
          case "offer_announcement":
            userPrompt = `Write an exciting announcement post for this offer: ${topic || "special sale"}. Create urgency and highlight the value. Include emojis if appropriate for the brand.`;
            break;
          case "whatsapp_reply":
            userPrompt = `Write a helpful, friendly WhatsApp reply to this customer inquiry: "${topic}". Be concise, helpful, and guide them towards a purchase if appropriate.`;
            break;
          case "story_content":
            userPrompt = `Create engaging Instagram/WhatsApp story content about ${topic || "the brand"}. Make it catchy and suitable for stories format with quick, impactful text.`;
            break;
          default:
            userPrompt = `Create ${contentType || "social media"} content about ${topic || "the brand"}. Make it engaging and on-brand.`;
        }
      }

      // Call DeepSeek AI
      const result = await generateWithAI({ systemPrompt, userPrompt });
      
      if (result.error) {
        return res.status(500).json({ error: result.error });
      }

      // Track first content generation milestone
      await storage.trackFirstContent(userId);

      res.json({ 
        content: result.content,
        contentType,
        language,
        platform
      });
    } catch (error) {
      console.error("Error generating content:", error);
      res.status(500).json({ error: "Failed to generate content" });
    }
  });

  // Content Ideas Routes
  app.get("/api/content-ideas", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const ideas = await storage.getContentIdeas(userId);
      res.json(ideas);
    } catch (error) {
      console.error("Error fetching content ideas:", error);
      res.status(500).json({ error: "Failed to fetch content ideas" });
    }
  });

  app.post("/api/content-ideas", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const validated = insertContentIdeaSchema.parse({ ...req.body, userId });
      const idea = await storage.createContentIdea(validated);
      res.json(idea);
    } catch (error) {
      console.error("Error creating content idea:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.delete("/api/content-ideas/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteContentIdea(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting content idea:", error);
      res.status(500).json({ error: "Failed to delete content idea" });
    }
  });

  // Content Library Routes
  app.get("/api/content-library", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const library = await storage.getContentLibrary(userId);
      res.json(library);
    } catch (error) {
      console.error("Error fetching content library:", error);
      res.status(500).json({ error: "Failed to fetch content library" });
    }
  });

  app.get("/api/content-library/:id", isAuthenticated, async (req, res) => {
    try {
      const content = await storage.getContentById(req.params.id);
      if (!content) {
        return res.status(404).json({ error: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.post("/api/content-library", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const validated = insertContentLibrarySchema.parse({ ...req.body, userId });
      const content = await storage.createContent(validated);
      
      // Track first save milestone
      await storage.trackFirstSave(userId);
      
      res.json(content);
    } catch (error) {
      console.error("Error creating content:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.patch("/api/content-library/:id", isAuthenticated, async (req, res) => {
    try {
      const content = await storage.updateContent(req.params.id, req.body);
      res.json(content);
    } catch (error) {
      console.error("Error updating content:", error);
      res.status(400).json({ error: "Failed to update content" });
    }
  });

  app.delete("/api/content-library/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteContent(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting content:", error);
      res.status(500).json({ error: "Failed to delete content" });
    }
  });

  // Scheduled Content Routes
  app.get("/api/scheduled-content", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const scheduled = await storage.getScheduledContent(userId);
      res.json(scheduled);
    } catch (error) {
      console.error("Error fetching scheduled content:", error);
      res.status(500).json({ error: "Failed to fetch scheduled content" });
    }
  });

  app.post("/api/scheduled-content", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const validated = insertScheduledContentSchema.parse({ ...req.body, userId });
      const scheduled = await storage.createScheduledContent(validated);
      
      // Track first schedule milestone
      await storage.trackFirstSchedule(userId);
      
      res.json(scheduled);
    } catch (error) {
      console.error("Error creating scheduled content:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.delete("/api/scheduled-content/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteScheduledContent(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting scheduled content:", error);
      res.status(500).json({ error: "Failed to delete scheduled content" });
    }
  });

  app.patch("/api/scheduled-content/:id", isAuthenticated, async (req, res) => {
    try {
      const updated = await storage.updateScheduledContent(req.params.id, req.body);
      res.json(updated);
    } catch (error) {
      console.error("Error updating scheduled content:", error);
      res.status(400).json({ error: "Failed to update scheduled content" });
    }
  });

  // Leads Routes
  app.get("/api/leads", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const leads = await storage.getLeads(userId);
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  app.post("/api/leads", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const validated = insertLeadSchema.parse({ ...req.body, userId });
      const lead = await storage.createLead(validated);
      res.json(lead);
    } catch (error) {
      console.error("Error creating lead:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.patch("/api/leads/:id", isAuthenticated, async (req, res) => {
    try {
      const lead = await storage.updateLead(req.params.id, req.body);
      res.json(lead);
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(400).json({ error: "Failed to update lead" });
    }
  });

  app.delete("/api/leads/:id", isAuthenticated, async (req, res) => {
    try {
      await storage.deleteLead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting lead:", error);
      res.status(500).json({ error: "Failed to delete lead" });
    }
  });

  // AI Generation Endpoint using DeepSeek API
  app.post("/api/generate-content", isAuthenticated, async (req, res) => {
    try {
      if (!process.env.DEEPSEEK_API_KEY) {
        return res.status(500).json({ error: "AI service not configured. Please add DEEPSEEK_API_KEY." });
      }
      
      const userId = getUserId(req);
      const { type, channel, instruction, language } = req.body;
      
      // Get brand profile for context
      const brandProfile = await storage.getBrandProfile(userId);
      
      const toneDescription = brandProfile 
        ? `Formal: ${brandProfile.toneFormal}%, Playful: ${brandProfile.tonePlayful}%, Storytelling: ${brandProfile.toneStorytelling}%, Emojis: ${brandProfile.toneEmojis}%`
        : 'friendly and professional';
      
      const brandContext = brandProfile 
        ? `Brand: ${brandProfile.name}. Industry: ${brandProfile.industry || 'General'}. Target audience: ${brandProfile.icp || 'General consumers'}. Tone: ${toneDescription}. Writing samples: ${brandProfile.writingSamples?.join('; ') || 'None provided'}.`
        : 'No brand profile available.';

      const prompt = `You are a commerce-focused content creator for Indian brands. Generate 2 different content options.

${brandContext}

Task: Create ${type} content for ${channel} platform.
Language: ${language} (use natural code-mixing if Hinglish)
User instruction: ${instruction || 'Create engaging commerce content'}

Respond in this exact JSON format:
[
  {
    "title": "Option 1: [Short descriptive title]",
    "content": "[The actual content with emojis, hashtags as appropriate for the platform]"
  },
  {
    "title": "Option 2: [Short descriptive title]",
    "content": "[Alternative version with different angle/hook]"
  }
]

Make the content authentic, engaging, and optimized for Indian audiences. Use appropriate emojis and hashtags for the platform.`;

      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.8
        })
      });

      if (!response.ok) {
        throw new Error(`DeepSeek API error: ${response.status}`);
      }

      const data = await response.json() as { choices: Array<{ message: { content: string } }> };
      const aiContent = data.choices[0]?.message?.content || '[]';
      
      // Parse the AI response
      let parsedResults;
      try {
        const jsonMatch = aiContent.match(/\[[\s\S]*\]/);
        parsedResults = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
      } catch {
        parsedResults = [
          { title: "Generated Content", content: aiContent }
        ];
      }

      const results = parsedResults.map((item: { title: string; content: string }) => ({
        id: Math.random().toString(),
        title: item.title || "Generated Content",
        content: item.content || aiContent,
        description: `Optimized for ${channel} • ${language}`,
      }));
      
      res.json(results);
    } catch (error) {
      console.error("Error generating content:", error);
      res.status(500).json({ error: "Failed to generate content" });
    }
  });

  // AI Suggested Reply using DeepSeek API
  app.post("/api/generate-reply", isAuthenticated, async (req, res) => {
    try {
      if (!process.env.DEEPSEEK_API_KEY) {
        return res.status(500).json({ error: "AI service not configured. Please add DEEPSEEK_API_KEY." });
      }
      
      const userId = getUserId(req);
      
      // Check credits before making AI call
      const creditCheck = await checkAndDecrementCredits(userId);
      if (!creditCheck.allowed) {
        return res.status(402).json({ 
          error: "credits_exhausted",
          message: "You've used all your AI credits for this month. Upgrade to Pro for more credits."
        });
      }
      
      const { leadText, platform, intent } = req.body;
      
      // Get brand profile for context
      const brandProfile = await storage.getBrandProfile(userId);
      
      const toneDesc = brandProfile 
        ? `Formal: ${brandProfile.toneFormal}%, Playful: ${brandProfile.tonePlayful}%`
        : 'friendly and professional';
      
      const brandContext = brandProfile 
        ? `Brand: ${brandProfile.name}. Industry: ${brandProfile.industry || 'General'}. Tone: ${toneDesc}.`
        : 'Respond as a helpful business.';

      const prompt = `You are a customer service assistant for an Indian brand. Generate a helpful reply.

${brandContext}

Customer message from ${platform}: "${leadText}"
Customer intent level: ${intent}

Generate a concise, friendly reply in the same language as the customer message (English, Hindi, or Hinglish). Keep it under 150 characters if possible. Be helpful and include relevant emojis.

Respond with just the reply text, no quotes or formatting.`;

      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`DeepSeek API error: ${response.status}`);
      }

      const data = await response.json() as { choices: Array<{ message: { content: string } }> };
      const reply = data.choices[0]?.message?.content?.trim() || "Thank you for reaching out! We'll get back to you shortly.";
      
      res.json({ suggestedReply: reply });
    } catch (error) {
      console.error("Error generating reply:", error);
      res.status(500).json({ error: "Failed to generate reply" });
    }
  });

  // Payment Routes
  
  // Get pricing info based on user's billing currency
  app.get("/api/payment/pricing", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const user = await storage.getUser(userId);
      const currency = user?.billingCurrency === "INR" ? "INR" : "USD";
      const pricing = PRICING[currency];
      
      res.json({
        amount: pricing.amount,
        currency: pricing.currency,
        display: pricing.display,
        keyId: process.env.RAZORPAY_KEY_ID
      });
    } catch (error) {
      console.error("Error fetching pricing:", error);
      res.status(500).json({ error: "Failed to fetch pricing" });
    }
  });

  // Create Razorpay order for Pro upgrade
  app.post("/api/payment/create-order", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      // Check if already Pro
      if (user.plan === "pro") {
        return res.status(400).json({ error: "Already on Pro plan" });
      }
      
      // Get pricing based on billing currency
      const currency = user.billingCurrency === "INR" ? "INR" : "USD";
      const pricing = PRICING[currency];
      
      // Create Razorpay order
      const order = await getRazorpay().orders.create({
        amount: pricing.amount,
        currency: pricing.currency,
        receipt: `pro_upgrade_${userId}_${Date.now()}`,
        notes: {
          userId: userId,
          plan: "pro",
          email: user.email || ""
        }
      });
      
      res.json({
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
        userEmail: user.email,
        userName: user.firstName || ""
      });
    } catch (error: any) {
      // Comprehensive Razorpay error logging
      console.error("=== RAZORPAY ORDER CREATION FAILED ===");
      console.error("Full error object:", JSON.stringify(error, null, 2));
      console.error("Error code:", error?.error?.code);
      console.error("Error description:", error?.error?.description);
      console.error("Error source:", error?.error?.source);
      console.error("Error step:", error?.error?.step);
      console.error("Error reason:", error?.error?.reason);
      console.error("Error metadata:", error?.error?.metadata);
      console.error("Error message:", error?.message);
      console.error("Error stack:", error?.stack);
      console.error("========================================");
      
      const errorDetails = error?.error?.description || 
                          error?.error?.reason || 
                          error?.message || 
                          "Unknown error - check server logs";
      
      res.status(500).json({ 
        error: "Failed to create payment order",
        details: errorDetails,
        code: error?.error?.code
      });
    }
  });
  
  // Update user's billing currency based on TRUSTED server-side geolocation ONLY
  // SECURITY: Only trusts Cloudflare's CF-IPCountry header which cannot be spoofed by clients
  // If running behind other infrastructure, add those trusted headers here
  app.post("/api/user/billing-currency", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      // ONLY trust infrastructure-provided country headers
      // These are set by the CDN/proxy and CANNOT be spoofed by clients
      const cfIpCountry = req.headers['cf-ipcountry'] as string | undefined;
      const vercelCountry = req.headers['x-vercel-ip-country'] as string | undefined;
      
      // Get country from trusted infrastructure headers ONLY
      let countryCode: string | null = null;
      
      if (cfIpCountry && cfIpCountry !== 'XX' && cfIpCountry !== 'T1') {
        // Cloudflare's geo header - most reliable in production
        countryCode = cfIpCountry;
      } else if (vercelCountry) {
        // Vercel's geo header
        countryCode = vercelCountry;
      }
      
      // Only update currency if we have a TRUSTED country code from infrastructure
      // This prevents spoofing since clients cannot set these headers
      if (countryCode) {
        const isIndia = countryCode === 'IN';
        const billingCurrency = isIndia ? "INR" : "USD";
        
        // Only update if currency is different
        if (user.billingCurrency !== billingCurrency) {
          await storage.updateUserBillingCurrency(userId, billingCurrency);
          console.log(`Updated billing currency for user ${userId} to ${billingCurrency} (country: ${countryCode})`);
        }
        
        res.json({ 
          success: true, 
          billingCurrency,
          message: `Billing currency set to ${billingCurrency}`
        });
      } else {
        // No trusted location data available - keep existing currency
        // This is the secure fallback: don't change currency without verified location
        res.json({ 
          success: true, 
          billingCurrency: user.billingCurrency || "USD",
          message: "Using existing billing currency"
        });
      }
    } catch (error) {
      console.error("Error updating billing currency:", error);
      res.status(500).json({ error: "Failed to update billing currency" });
    }
  });

  // Verify Razorpay payment and upgrade user
  app.post("/api/payment/verify", isAuthenticated, async (req, res) => {
    try {
      const userId = getUserId(req);
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
      
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({ error: "Missing payment details" });
      }
      
      // Verify signature
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      if (!keySecret) {
        return res.status(500).json({ error: "Payment verification not configured" });
      }
      
      const body = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(body)
        .digest("hex");
      
      if (expectedSignature !== razorpay_signature) {
        return res.status(400).json({ error: "Invalid payment signature" });
      }
      
      // Upgrade user to Pro
      await storage.upgradeUserToPro(userId);
      
      res.json({ 
        success: true, 
        message: "Payment verified and account upgraded to Pro!",
        plan: "pro"
      });
    } catch (error) {
      console.error("Error verifying payment:", error);
      res.status(500).json({ error: "Failed to verify payment" });
    }
  });

  return httpServer;
}
