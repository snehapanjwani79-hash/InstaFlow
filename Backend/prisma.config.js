import "dotenv/config";
import { defineConfig } from "prisma/config";

const prismaMigrationUrl = process.env.DIRECT_URL ?? process.env.PRISMA_MIGRATION_URL;

if (!prismaMigrationUrl) {
  throw new Error("DIRECT_URL is required for Prisma migration and introspection commands.");
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: prismaMigrationUrl,
  },
});
