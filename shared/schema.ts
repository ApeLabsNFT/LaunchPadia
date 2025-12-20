import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb, index, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  plan: text("plan").default("free"),
  creditsUsed: integer("credits_used").default(0),
  creditsResetAt: timestamp("credits_reset_at"),
  billingCurrency: text("billing_currency").default("USD"),
  hasSeenWelcome: boolean("has_seen_welcome").default(false),
  firstContentAt: timestamp("first_content_at"),
  firstSaveAt: timestamp("first_save_at"),
  firstScheduleAt: timestamp("first_schedule_at"),
  ideasRefreshCount: integer("ideas_refresh_count").default(0),
  lastIdeasRefreshAt: timestamp("last_ideas_refresh_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const brandProfiles = pgTable("brand_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  industry: text("industry"),
  website: text("website"),
  tagline: text("tagline"),
  description: text("description"),
  languages: text("languages").array().default(sql`ARRAY[]::text[]`),
  icp: text("icp"),
  products: text("products").array().default(sql`ARRAY[]::text[]`),
  offers: text("offers").array().default(sql`ARRAY[]::text[]`),
  toneFormal: integer("tone_formal").default(50),
  tonePlayful: integer("tone_playful").default(50),
  toneStorytelling: integer("tone_storytelling").default(50),
  toneEmojis: integer("tone_emojis").default(50),
  writingSamples: text("writing_samples").array().default(sql`ARRAY[]::text[]`),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  whatsappNumber: text("whatsapp_number"),
  onboardingComplete: boolean("onboarding_complete").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const contentIdeas = pgTable("content_ideas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  offerTag: text("offer_tag"),
  channel: text("channel").array().notNull(),
  language: text("language").notNull(),
  tags: text("tags").array().default(sql`ARRAY[]::text[]`),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contentLibrary = pgTable("content_library", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  channel: text("channel").notNull(),
  status: text("status").notNull().default("draft"),
  language: text("language").notNull(),
  type: text("type"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const scheduledContent = pgTable("scheduled_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  contentId: varchar("content_id").notNull().references(() => contentLibrary.id),
  scheduledAt: timestamp("scheduled_at").notNull(),
  channel: text("channel").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const competitorPosts = pgTable("competitor_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  brandName: text("brand_name").notNull(),
  brandHandle: text("brand_handle"),
  platform: text("platform").notNull(),
  postContent: text("post_content").notNull(),
  postUrl: text("post_url"),
  likes: integer("likes").default(0),
  comments: integer("comments").default(0),
  shares: integer("shares").default(0),
  industry: text("industry"),
  language: text("language").default("English"),
  whyItWorked: text("why_it_worked"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const savedIdeas = pgTable("saved_ideas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  competitorPostId: varchar("competitor_post_id").notNull().references(() => competitorPosts.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Magic link tokens for custom auth
export const magicTokens = pgTable("magic_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").notNull(),
  token: varchar("token").notNull().unique(),
  timezone: varchar("timezone"),
  expiresAt: timestamp("expires_at").notNull(),
  used: boolean("used").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const leads = pgTable("leads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  platform: text("platform").notNull(),
  sender: text("sender").notNull(),
  text: text("text").notNull(),
  status: text("status").notNull().default("new"),
  intent: text("intent").notNull(),
  type: text("type").notNull(),
  suggestedReply: text("suggested_reply"),
  sourceUrl: text("source_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({
  createdAt: true,
  updatedAt: true,
});

export const insertBrandProfileSchema = createInsertSchema(brandProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertContentIdeaSchema = createInsertSchema(contentIdeas).omit({
  id: true,
  createdAt: true,
});

export const insertContentLibrarySchema = createInsertSchema(contentLibrary).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertScheduledContentSchema = createInsertSchema(scheduledContent).omit({
  id: true,
  createdAt: true,
});

export const insertLeadSchema = createInsertSchema(leads).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCompetitorPostSchema = createInsertSchema(competitorPosts).omit({
  id: true,
  createdAt: true,
});

export const insertSavedIdeaSchema = createInsertSchema(savedIdeas).omit({
  id: true,
  createdAt: true,
});

export const insertMagicTokenSchema = createInsertSchema(magicTokens).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

export type InsertBrandProfile = z.infer<typeof insertBrandProfileSchema>;
export type BrandProfile = typeof brandProfiles.$inferSelect;

export type InsertContentIdea = z.infer<typeof insertContentIdeaSchema>;
export type ContentIdea = typeof contentIdeas.$inferSelect;

export type InsertContentLibrary = z.infer<typeof insertContentLibrarySchema>;
export type ContentLibrary = typeof contentLibrary.$inferSelect;

export type InsertScheduledContent = z.infer<typeof insertScheduledContentSchema>;
export type ScheduledContent = typeof scheduledContent.$inferSelect;

export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leads.$inferSelect;

export type InsertCompetitorPost = z.infer<typeof insertCompetitorPostSchema>;
export type CompetitorPost = typeof competitorPosts.$inferSelect;

export type InsertSavedIdea = z.infer<typeof insertSavedIdeaSchema>;
export type SavedIdea = typeof savedIdeas.$inferSelect;

export type InsertMagicToken = z.infer<typeof insertMagicTokenSchema>;
export type MagicToken = typeof magicTokens.$inferSelect;
