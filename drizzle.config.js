import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./utils/schema.js",
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_Tb4PjcXy0oia@ep-icy-leaf-af1seoub-pooler.c-2.us-west-2.aws.neon.tech/interview-master?sslmode=require&channel_binding=require",
  },
});
