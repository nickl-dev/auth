import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  schemaFilter: ["auth_app"],
  tablesFilter: ["users_auth", "user_sessions_auth"],
  dbCredentials: { url: process.env.DATABASE_URL! }
});
