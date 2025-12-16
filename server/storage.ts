import { 
  users, 
  brandProfiles,
  contentIdeas,
  contentLibrary,
  scheduledContent,
  leads,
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
  type InsertLead
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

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
  deleteScheduledContent(id: string): Promise<void>;
  
  getLeads(userId: string): Promise<Lead[]>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead>;
  deleteLead(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async checkDatabaseConnection(): Promise<boolean> {
    try {
      await db.execute(sql`SELECT 1`);
      return true;
    } catch {
      return false;
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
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
    const [profile] = await db.select().from(brandProfiles).where(eq(brandProfiles.userId, userId));
    return profile || undefined;
  }

  async upsertBrandProfile(profile: InsertBrandProfile): Promise<BrandProfile> {
    const existing = await this.getBrandProfile(profile.userId);
    
    if (existing) {
      const [updated] = await db
        .update(brandProfiles)
        .set({ ...profile, updatedAt: new Date() })
        .where(eq(brandProfiles.userId, profile.userId))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(brandProfiles)
        .values(profile)
        .returning();
      return created;
    }
  }

  async getContentIdeas(userId: string): Promise<ContentIdea[]> {
    return await db.select().from(contentIdeas)
      .where(eq(contentIdeas.userId, userId))
      .orderBy(desc(contentIdeas.createdAt));
  }

  async createContentIdea(idea: InsertContentIdea): Promise<ContentIdea> {
    const [created] = await db
      .insert(contentIdeas)
      .values(idea)
      .returning();
    return created;
  }

  async deleteContentIdea(id: string): Promise<void> {
    await db.delete(contentIdeas).where(eq(contentIdeas.id, id));
  }

  async getContentLibrary(userId: string): Promise<ContentLibrary[]> {
    return await db.select().from(contentLibrary)
      .where(eq(contentLibrary.userId, userId))
      .orderBy(desc(contentLibrary.createdAt));
  }

  async getContentById(id: string): Promise<ContentLibrary | undefined> {
    const [content] = await db.select().from(contentLibrary).where(eq(contentLibrary.id, id));
    return content || undefined;
  }

  async createContent(content: InsertContentLibrary): Promise<ContentLibrary> {
    const [created] = await db
      .insert(contentLibrary)
      .values(content)
      .returning();
    return created;
  }

  async updateContent(id: string, content: Partial<InsertContentLibrary>): Promise<ContentLibrary> {
    const [updated] = await db
      .update(contentLibrary)
      .set({ ...content, updatedAt: new Date() })
      .where(eq(contentLibrary.id, id))
      .returning();
    return updated;
  }

  async deleteContent(id: string): Promise<void> {
    await db.delete(contentLibrary).where(eq(contentLibrary.id, id));
  }

  async getScheduledContent(userId: string): Promise<ScheduledContent[]> {
    return await db.select().from(scheduledContent)
      .where(eq(scheduledContent.userId, userId))
      .orderBy(scheduledContent.scheduledAt);
  }

  async createScheduledContent(schedule: InsertScheduledContent): Promise<ScheduledContent> {
    const [created] = await db
      .insert(scheduledContent)
      .values(schedule)
      .returning();
    return created;
  }

  async deleteScheduledContent(id: string): Promise<void> {
    await db.delete(scheduledContent).where(eq(scheduledContent.id, id));
  }

  async getLeads(userId: string): Promise<Lead[]> {
    return await db.select().from(leads)
      .where(eq(leads.userId, userId))
      .orderBy(desc(leads.createdAt));
  }

  async createLead(lead: InsertLead): Promise<Lead> {
    const [created] = await db
      .insert(leads)
      .values(lead)
      .returning();
    return created;
  }

  async updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead> {
    const [updated] = await db
      .update(leads)
      .set({ ...lead, updatedAt: new Date() })
      .where(eq(leads.id, id))
      .returning();
    return updated;
  }

  async deleteLead(id: string): Promise<void> {
    await db.delete(leads).where(eq(leads.id, id));
  }
}

export const storage = new DatabaseStorage();
