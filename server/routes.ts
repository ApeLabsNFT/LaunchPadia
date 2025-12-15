import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertBrandProfileSchema,
  insertContentIdeaSchema,
  insertContentLibrarySchema,
  insertScheduledContentSchema,
  insertLeadSchema
} from "@shared/schema";

// Mock user ID for MVP - in production, use proper authentication
const MOCK_USER_ID = "demo-user-123";

// Middleware to simulate logged-in user
function getMockUserId(req: Request): string {
  return MOCK_USER_ID;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Brand Profile Routes
  app.get("/api/brand-profile", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const profile = await storage.getBrandProfile(userId);
      res.json(profile || null);
    } catch (error) {
      console.error("Error fetching brand profile:", error);
      res.status(500).json({ error: "Failed to fetch brand profile" });
    }
  });

  app.post("/api/brand-profile", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const validated = insertBrandProfileSchema.parse({ ...req.body, userId });
      const profile = await storage.upsertBrandProfile(validated);
      res.json(profile);
    } catch (error) {
      console.error("Error saving brand profile:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  // Content Ideas Routes
  app.get("/api/content-ideas", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const ideas = await storage.getContentIdeas(userId);
      res.json(ideas);
    } catch (error) {
      console.error("Error fetching content ideas:", error);
      res.status(500).json({ error: "Failed to fetch content ideas" });
    }
  });

  app.post("/api/content-ideas", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const validated = insertContentIdeaSchema.parse({ ...req.body, userId });
      const idea = await storage.createContentIdea(validated);
      res.json(idea);
    } catch (error) {
      console.error("Error creating content idea:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.delete("/api/content-ideas/:id", async (req, res) => {
    try {
      await storage.deleteContentIdea(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting content idea:", error);
      res.status(500).json({ error: "Failed to delete content idea" });
    }
  });

  // Content Library Routes
  app.get("/api/content-library", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const library = await storage.getContentLibrary(userId);
      res.json(library);
    } catch (error) {
      console.error("Error fetching content library:", error);
      res.status(500).json({ error: "Failed to fetch content library" });
    }
  });

  app.get("/api/content-library/:id", async (req, res) => {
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

  app.post("/api/content-library", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const validated = insertContentLibrarySchema.parse({ ...req.body, userId });
      const content = await storage.createContent(validated);
      res.json(content);
    } catch (error) {
      console.error("Error creating content:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.patch("/api/content-library/:id", async (req, res) => {
    try {
      const content = await storage.updateContent(req.params.id, req.body);
      res.json(content);
    } catch (error) {
      console.error("Error updating content:", error);
      res.status(400).json({ error: "Failed to update content" });
    }
  });

  app.delete("/api/content-library/:id", async (req, res) => {
    try {
      await storage.deleteContent(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting content:", error);
      res.status(500).json({ error: "Failed to delete content" });
    }
  });

  // Scheduled Content Routes
  app.get("/api/scheduled-content", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const scheduled = await storage.getScheduledContent(userId);
      res.json(scheduled);
    } catch (error) {
      console.error("Error fetching scheduled content:", error);
      res.status(500).json({ error: "Failed to fetch scheduled content" });
    }
  });

  app.post("/api/scheduled-content", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const validated = insertScheduledContentSchema.parse({ ...req.body, userId });
      const scheduled = await storage.createScheduledContent(validated);
      res.json(scheduled);
    } catch (error) {
      console.error("Error creating scheduled content:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.delete("/api/scheduled-content/:id", async (req, res) => {
    try {
      await storage.deleteScheduledContent(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting scheduled content:", error);
      res.status(500).json({ error: "Failed to delete scheduled content" });
    }
  });

  // Leads Routes
  app.get("/api/leads", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const leads = await storage.getLeads(userId);
      res.json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({ error: "Failed to fetch leads" });
    }
  });

  app.post("/api/leads", async (req, res) => {
    try {
      const userId = getMockUserId(req);
      const validated = insertLeadSchema.parse({ ...req.body, userId });
      const lead = await storage.createLead(validated);
      res.json(lead);
    } catch (error) {
      console.error("Error creating lead:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.patch("/api/leads/:id", async (req, res) => {
    try {
      const lead = await storage.updateLead(req.params.id, req.body);
      res.json(lead);
    } catch (error) {
      console.error("Error updating lead:", error);
      res.status(400).json({ error: "Failed to update lead" });
    }
  });

  app.delete("/api/leads/:id", async (req, res) => {
    try {
      await storage.deleteLead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting lead:", error);
      res.status(500).json({ error: "Failed to delete lead" });
    }
  });

  // AI Generation Endpoint (Mock for now)
  app.post("/api/generate-content", async (req, res) => {
    try {
      const { type, channel, instruction, language } = req.body;
      
      // Mock AI generation - in production, this would call DeepSeek API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const results = [
        {
          id: Math.random().toString(),
          title: "Option 1: Engaging Hook",
          content: type === 'WhatsApp Reply Template' 
            ? "Hi there! 👋 Thanks for checking. Your order is currently being packed with love 📦 and will be shipped within 24 hours. You'll get a tracking link soon! - Team Lumina"
            : "Want that festive glow? ✨\n\nDiwali aa rahi hai and your skin needs some love! 🪔 Our Vitamin C Serum is packed with pure goodness to give you that instant radiance.\n\n✅ 100% Natural\n✅ Paraben Free\n✅ Made for Indian Skin\n\nGrab yours now! Link in bio. 🛍️\n\n#GlowUp #DiwaliReady #SkincareRoutine #LuminaOrganics",
          description: `Optimized for ${channel} • ${language}`,
        },
        {
          id: Math.random().toString(),
          title: "Option 2: Direct Benefit",
          content: "Dull skin? Not anymore. 🙅‍♀️\n\nTry the Lumina Vitamin C Serum today. Sirf 2 weeks mein dekho difference!\n\nShop now at lumina.in 🛒",
          description: `Optimized for ${channel} • ${language}`,
        }
      ];
      
      res.json(results);
    } catch (error) {
      console.error("Error generating content:", error);
      res.status(500).json({ error: "Failed to generate content" });
    }
  });

  // AI Suggested Reply (Mock for now)
  app.post("/api/generate-reply", async (req, res) => {
    try {
      const { leadText, platform, intent } = req.body;
      
      // Mock AI generation - in production, this would call DeepSeek API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const reply = intent === 'high' 
        ? "Hi! Our Vitamin C Serum is ₹899. Yes, we offer COD in Mumbai! 🚚 You can order here: lumina.in/vit-c"
        : "Thank you for reaching out! We'll get back to you shortly. 😊";
      
      res.json({ suggestedReply: reply });
    } catch (error) {
      console.error("Error generating reply:", error);
      res.status(500).json({ error: "Failed to generate reply" });
    }
  });

  return httpServer;
}
