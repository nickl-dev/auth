import { pgSchema, pgTable, uuid, text, timestamp } from "drizzle-orm/pg-core";

export const authApp = pgSchema("auth_app");

export const users = authApp.table("users_auth", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow()
});
