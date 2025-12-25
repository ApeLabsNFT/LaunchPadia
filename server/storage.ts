import { 
  users, 
  brandProfiles,
  contentIdeas,
  contentLibrary,
  scheduledContent,
  leads,
  competitorPosts,
  savedIdeas,
  magicTokens,
  type User, 
  type UpsertUser,
  type BrandProfile,
  type InsertBrandProfile,
  type ContentIdea,
  type InsertContentIdea,
  type ContentLibrary,
  type InsertContentLibrary,
  type ScheduledContent,
  type InsertScheduledContent,
  type Lead,
  type InsertLead,
  type CompetitorPost,
  type InsertCompetitorPost,
  type SavedIdea,
  type InsertSavedIdea,
  type MagicToken,
  type InsertMagicToken
} from "@shared/schema";
import { db, checkDatabaseConnection } from "./db";
import { eq, desc, sql, and, gt } from "drizzle-orm";

function getDb() {
  if (!db) {
    throw new Error("Database not available");
  }
  return db;
}

export interface IStorage {
  checkDatabaseConnection(): Promise<boolean>;
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  getBrandProfile(userId: string): Promise<BrandProfile | undefined>;
  upsertBrandProfile(profile: InsertBrandProfile): Promise<BrandProfile>;
  
  getContentIdeas(userId: string): Promise<ContentIdea[]>;
  createContentIdea(idea: InsertContentIdea): Promise<ContentIdea>;
  deleteContentIdea(id: string): Promise<void>;
  
  getContentLibrary(userId: string): Promise<ContentLibrary[]>;
  getContentById(id: string): Promise<ContentLibrary | undefined>;
  createContent(content: InsertContentLibrary): Promise<ContentLibrary>;
  updateContent(id: string, content: Partial<InsertContentLibrary>): Promise<ContentLibrary>;
  deleteContent(id: string): Promise<void>;
  
  getScheduledContent(userId: string): Promise<ScheduledContent[]>;
  createScheduledContent(schedule: InsertScheduledContent): Promise<ScheduledContent>;
  updateScheduledContent(id: string, data: Partial<InsertScheduledContent>): Promise<ScheduledContent>;
  deleteScheduledContent(id: string): Promise<void>;
  
  getLeads(userId: string): Promise<Lead[]>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead>;
  deleteLead(id: string): Promise<void>;
  
  // Credit system
  getUserCredits(userId: string): Promise<{ creditsUsed: number; plan: string; creditsResetAt: Date | null }>;
  incrementCreditsUsed(userId: string): Promise<void>;
  resetCreditsIfNeeded(userId: string): Promise<void>;
  
  // Competitor posts / Ideas
  getCompetitorPosts(filters?: { platform?: string; language?: string; industry?: string }): Promise<CompetitorPost[]>;
  createCompetitorPost(post: InsertCompetitorPost): Promise<CompetitorPost>;
  
  // Saved Ideas
  getSavedIdeas(userId: string): Promise<(SavedIdea & { post: CompetitorPost })[]>;
  saveIdea(savedIdea: InsertSavedIdea): Promise<SavedIdea>;
  deleteSavedIdea(id: string): Promise<void>;
  
  // Magic tokens for custom auth
  createMagicToken(email: string, token: string, timezone?: string): Promise<MagicToken>;
  verifyMagicToken(token: string): Promise<MagicToken | null>;
  markTokenUsed(token: string): Promise<void>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUserByEmail(email: string, billingCurrency?: string): Promise<User>;
  updateUserBillingCurrency(userId: string, billingCurrency: string): Promise<void>;
  
  // User progress tracking for FTUX
  getUserProgress(userId: string): Promise<{ hasSeenWelcome: boolean; firstContentAt: Date | null; firstSaveAt: Date | null; firstScheduleAt: Date | null }>;
  markWelcomeSeen(userId: string): Promise<void>;
  trackFirstContent(userId: string): Promise<void>;
  trackFirstSave(userId: string): Promise<void>;
  trackFirstSchedule(userId: string): Promise<void>;
  
  // Ideas refresh limits
  getIdeasRefreshInfo(userId: string): Promise<{ plan: string; refreshCount: number; lastRefreshAt: Date | null }>;
  trackIdeasRefresh(userId: string): Promise<void>;
  canRefreshIdeas(userId: string): Promise<{ allowed: boolean; reason?: string; remaining?: number }>;
  
  // Plan upgrade
  upgradeUserToPro(userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async checkDatabaseConnection(): Promise<boolean> {
    return await checkDatabaseConnection();
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await getDb().select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await getDb()
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async getBrandProfile(userId: string): Promise<BrandProfile | undefined> {
    const [profile] = await getDb().select().from(brandProfiles).where(eq(brandProfiles.userId, userId));
    return profile || undefined;
  }

  async upsertBrandProfile(profile: InsertBrandProfile): Promise<BrandProfile> {
    console.log("[DB] Upserting brand profile for user:", profile.userId);
    console.log("[DB] Brand profile data:", JSON.stringify({
      name: profile.name,
      industry: profile.industry,
      targetAudience: profile.targetAudience,
      onboardingComplete: profile.onboardingComplete,
      languages: profile.languages
    }, null, 2));
    
    const existing = await this.getBrandProfile(profile.userId);
    
    if (existing) {
      console.log("[DB] Existing profile found, updating...");
      const [updated] = await getDb()
        .update(brandProfiles)
        .set({ ...profile, updatedAt: new Date() })
        .where(eq(brandProfiles.userId, profile.userId))
        .returning();
      console.log("[DB] Brand profile updated - ID:", updated.id, "Name:", updated.name, "Onboarding complete:", updated.onboardingComplete);
      return updated;
    } else {
      console.log("[DB] No existing profile, creating new...");
      const [created] = await getDb()
        .insert(brandProfiles)
        .values(profile)
        .returning();
      console.log("[DB] Brand profile created - ID:", created.id, "Name:", created.name, "Onboarding complete:", created.onboardingComplete);
      return created;
    }
  }

  async getContentIdeas(userId: string): Promise<ContentIdea[]> {
    return await getDb().select().from(contentIdeas)
      .where(eq(contentIdeas.userId, userId))
      .orderBy(desc(contentIdeas.createdAt));
  }

  async createContentIdea(idea: InsertContentIdea): Promise<ContentIdea> {
    const [created] = await getDb()
      .insert(contentIdeas)
      .values(idea)
      .returning();
    return created;
  }

  async deleteContentIdea(id: string): Promise<void> {
    await getDb().delete(contentIdeas).where(eq(contentIdeas.id, id));
  }

  async getContentLibrary(userId: string): Promise<ContentLibrary[]> {
    return await getDb().select().from(contentLibrary)
      .where(eq(contentLibrary.userId, userId))
      .orderBy(desc(contentLibrary.createdAt));
  }

  async getContentById(id: string): Promise<ContentLibrary | undefined> {
    const [content] = await getDb().select().from(contentLibrary).where(eq(contentLibrary.id, id));
    return content || undefined;
  }

  async createContent(content: InsertContentLibrary): Promise<ContentLibrary> {
    const [created] = await getDb()
      .insert(contentLibrary)
      .values(content)
      .returning();
    return created;
  }

  async updateContent(id: string, content: Partial<InsertContentLibrary>): Promise<ContentLibrary> {
    const [updated] = await getDb()
      .update(contentLibrary)
      .set({ ...content, updatedAt: new Date() })
      .where(eq(contentLibrary.id, id))
      .returning();
    return updated;
  }

  async deleteContent(id: string): Promise<void> {
    await getDb().delete(contentLibrary).where(eq(contentLibrary.id, id));
  }

  async getScheduledContent(userId: string): Promise<ScheduledContent[]> {
    return await getDb().select().from(scheduledContent)
      .where(eq(scheduledContent.userId, userId))
      .orderBy(scheduledContent.scheduledAt);
  }

  async createScheduledContent(schedule: InsertScheduledContent): Promise<ScheduledContent> {
    const [created] = await getDb()
      .insert(scheduledContent)
      .values(schedule)
      .returning();
    return created;
  }

  async updateScheduledContent(id: string, data: Partial<InsertScheduledContent>): Promise<ScheduledContent> {
    const [updated] = await getDb()
      .update(scheduledContent)
      .set(data)
      .where(eq(scheduledContent.id, id))
      .returning();
    return updated;
  }

  async deleteScheduledContent(id: string): Promise<void> {
    await getDb().delete(scheduledContent).where(eq(scheduledContent.id, id));
  }

  async getLeads(userId: string): Promise<Lead[]> {
    return await getDb().select().from(leads)
      .where(eq(leads.userId, userId))
      .orderBy(desc(leads.createdAt));
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const [created] = await getDb()
      .insert(leads)
      .values(lead)
      .returning();
    return created;
  }

  async updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead> {
    const [updated] = await getDb()
      .update(leads)
      .set({ ...lead, updatedAt: new Date() })
      .where(eq(leads.id, id))
      .returning();
    return updated;
  }

  async deleteLead(id: string): Promise<void> {
    await getDb().delete(leads).where(eq(leads.id, id));
  }

  // Credit system methods
  async getUserCredits(userId: string): Promise<{ creditsUsed: number; plan: string; creditsResetAt: Date | null }> {
    const user = await this.getUser(userId);
    if (!user) {
      return { creditsUsed: 0, plan: "free", creditsResetAt: null };
    }
    return {
      creditsUsed: user.creditsUsed ?? 0,
      plan: user.plan ?? "free",
      creditsResetAt: user.creditsResetAt ?? null
    };
  }

  async incrementCreditsUsed(userId: string): Promise<void> {
    await getDb()
      .update(users)
      .set({ 
        creditsUsed: sql`COALESCE(${users.creditsUsed}, 0) + 1`,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  async resetCreditsIfNeeded(userId: string): Promise<void> {
    const user = await this.getUser(userId);
    if (!user) return;

    const now = new Date();
    const resetAt = user.creditsResetAt;
    
    // If no reset date or reset date is in the past, reset credits
    if (!resetAt || resetAt < now) {
      const nextReset = new Date();
      nextReset.setMonth(nextReset.getMonth() + 1);
      nextReset.setDate(1);
      nextReset.setHours(0, 0, 0, 0);
      
      await getDb()
        .update(users)
        .set({ 
          creditsUsed: 0,
          creditsResetAt: nextReset,
          updatedAt: new Date()
        })
        .where(eq(users.id, userId));
    }
  }

  // Competitor posts methods
  async getCompetitorPosts(filters?: { platform?: string; language?: string; industry?: string }): Promise<CompetitorPost[]> {
    let query = getDb().select().from(competitorPosts);
    
    // For now, return all posts sorted by engagement. Filtering can be added with dynamic conditions.
    const posts = await query.orderBy(desc(competitorPosts.likes));
    
    // Apply filters in memory for simplicity
    return posts.filter(post => {
      if (filters?.platform && post.platform !== filters.platform) return false;
      if (filters?.language && post.language !== filters.language) return false;
      if (filters?.industry && post.industry !== filters.industry) return false;
      return true;
    });
  }

  async createCompetitorPost(post: InsertCompetitorPost): Promise<CompetitorPost> {
    const [created] = await getDb()
      .insert(competitorPosts)
      .values(post)
      .returning();
    return created;
  }

  // Saved Ideas methods
  async getSavedIdeas(userId: string): Promise<(SavedIdea & { post: CompetitorPost })[]> {
    const ideas = await getDb()
      .select()
      .from(savedIdeas)
      .innerJoin(competitorPosts, eq(savedIdeas.competitorPostId, competitorPosts.id))
      .where(eq(savedIdeas.userId, userId))
      .orderBy(desc(savedIdeas.createdAt));
    
    return ideas.map(row => ({
      ...row.saved_ideas,
      post: row.competitor_posts
    }));
  }

  async saveIdea(savedIdea: InsertSavedIdea): Promise<SavedIdea> {
    const [created] = await getDb()
      .insert(savedIdeas)
      .values(savedIdea)
      .returning();
    return created;
  }

  async deleteSavedIdea(id: string): Promise<void> {
    await getDb().delete(savedIdeas).where(eq(savedIdeas.id, id));
  }

  // Magic token methods for custom auth
  async createMagicToken(email: string, token: string, timezone?: string): Promise<MagicToken> {
    console.log("[DB] Creating magic token for email:", email, "timezone:", timezone);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    const [created] = await getDb()
      .insert(magicTokens)
      .values({ email, token, timezone, expiresAt })
      .returning();
    console.log("[DB] Magic token created with ID:", created.id);
    return created;
  }

  async verifyMagicToken(token: string): Promise<MagicToken | null> {
    const [magicToken] = await getDb()
      .select()
      .from(magicTokens)
      .where(
        and(
          eq(magicTokens.token, token),
          eq(magicTokens.used, false),
          gt(magicTokens.expiresAt, new Date())
        )
      );
    return magicToken || null;
  }

  async markTokenUsed(token: string): Promise<void> {
    await getDb()
      .update(magicTokens)
      .set({ used: true })
      .where(eq(magicTokens.token, token));
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    console.log("[DB] Looking up user by email:", email);
    const [user] = await getDb()
      .select()
      .from(users)
      .where(eq(users.email, email));
    console.log("[DB] User lookup result:", user ? `Found ID ${user.id}` : "Not found");
    return user || undefined;
  }

  async createUserByEmail(email: string, billingCurrency: string = 'USD'): Promise<User> {
    console.log("[DB] Creating new user - Email:", email, "Billing:", billingCurrency);
    const [user] = await getDb()
      .insert(users)
      .values({ email, billingCurrency })
      .returning();
    console.log("[DB] New user created - ID:", user.id, "Email:", user.email, "Billing:", user.billingCurrency);
    return user;
  }

  async updateUserBillingCurrency(userId: string, billingCurrency: string): Promise<void> {
    console.log("[DB] Updating billing currency for user:", userId, "to:", billingCurrency);
    await getDb()
      .update(users)
      .set({ billingCurrency, updatedAt: new Date() })
      .where(eq(users.id, userId));
    console.log("[DB] Billing currency updated successfully");
  }

  // User progress tracking for FTUX
  async getUserProgress(userId: string): Promise<{ hasSeenWelcome: boolean; firstContentAt: Date | null; firstSaveAt: Date | null; firstScheduleAt: Date | null }> {
    const user = await this.getUser(userId);
    if (!user) {
      return { hasSeenWelcome: false, firstContentAt: null, firstSaveAt: null, firstScheduleAt: null };
    }
    return {
      hasSeenWelcome: user.hasSeenWelcome ?? false,
      firstContentAt: user.firstContentAt ?? null,
      firstSaveAt: user.firstSaveAt ?? null,
      firstScheduleAt: user.firstScheduleAt ?? null
    };
  }

  async markWelcomeSeen(userId: string): Promise<void> {
    await getDb()
      .update(users)
      .set({ hasSeenWelcome: true, updatedAt: new Date() })
      .where(eq(users.id, userId));
  }

  async trackFirstContent(userId: string): Promise<void> {
    const user = await this.getUser(userId);
    if (user && !user.firstContentAt) {
      await getDb()
        .update(users)
        .set({ firstContentAt: new Date(), updatedAt: new Date() })
        .where(eq(users.id, userId));
    }
  }

  async trackFirstSave(userId: string): Promise<void> {
    const user = await this.getUser(userId);
    if (user && !user.firstSaveAt) {
      await getDb()
        .update(users)
        .set({ firstSaveAt: new Date(), updatedAt: new Date() })
        .where(eq(users.id, userId));
    }
  }

  async trackFirstSchedule(userId: string): Promise<void> {
    const user = await this.getUser(userId);
    if (user && !user.firstScheduleAt) {
      await getDb()
        .update(users)
        .set({ firstScheduleAt: new Date(), updatedAt: new Date() })
        .where(eq(users.id, userId));
    }
  }

  // Ideas refresh limits
  async getIdeasRefreshInfo(userId: string): Promise<{ plan: string; refreshCount: number; lastRefreshAt: Date | null }> {
    const user = await this.getUser(userId);
    if (!user) {
      return { plan: 'free', refreshCount: 0, lastRefreshAt: null };
    }
    return {
      plan: user.plan ?? 'free',
      refreshCount: user.ideasRefreshCount ?? 0,
      lastRefreshAt: user.lastIdeasRefreshAt ?? null
    };
  }

  async trackIdeasRefresh(userId: string): Promise<void> {
    const user = await this.getUser(userId);
    if (user) {
      await getDb()
        .update(users)
        .set({ 
          ideasRefreshCount: (user.ideasRefreshCount ?? 0) + 1,
          lastIdeasRefreshAt: new Date(),
          updatedAt: new Date() 
        })
        .where(eq(users.id, userId));
    }
  }

  async canRefreshIdeas(userId: string): Promise<{ allowed: boolean; reason?: string; remaining?: number }> {
    const user = await this.getUser(userId);
    if (!user) {
      return { allowed: false, reason: 'User not found' };
    }

    const plan = user.plan ?? 'free';
    const refreshCount = user.ideasRefreshCount ?? 0;
    const lastRefreshAt = user.lastIdeasRefreshAt;

    if (plan === 'free') {
      const maxFreeRefreshes = 3;
      if (refreshCount >= maxFreeRefreshes) {
        return { 
          allowed: false, 
          reason: 'Free plan limit reached. Upgrade to Pro for daily refreshes.',
          remaining: 0
        };
      }
      return { 
        allowed: true, 
        remaining: maxFreeRefreshes - refreshCount 
      };
    } else {
      if (lastRefreshAt) {
        const now = new Date();
        const lastRefreshDate = new Date(lastRefreshAt);
        const isSameDay = 
          lastRefreshDate.getFullYear() === now.getFullYear() &&
          lastRefreshDate.getMonth() === now.getMonth() &&
          lastRefreshDate.getDate() === now.getDate();
        
        if (isSameDay) {
          return { 
            allowed: false, 
            reason: 'You can refresh ideas once per day. Try again tomorrow.',
            remaining: 0
          };
        }
      }
      return { 
        allowed: true, 
        remaining: 1
      };
    }
  }

  // Plan upgrade
  async upgradeUserToPro(userId: string): Promise<void> {
    const nextReset = new Date();
    nextReset.setMonth(nextReset.getMonth() + 1);
    nextReset.setDate(1);
    nextReset.setHours(0, 0, 0, 0);

    await getDb()
      .update(users)
      .set({ 
        plan: "pro",
        creditsUsed: 0,
        creditsResetAt: nextReset,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }
}

export const storage = new DatabaseStorage();
