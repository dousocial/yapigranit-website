import path from "node:path";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  datasource: {
    // Yalnızca CLI (prisma generate / migrate diff) için; uygulama D1 binding kullanır
    url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
  },
});
