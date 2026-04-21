import { execSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { Environment } from "vitest/environments";
import { env } from "@/env/index.js";
import { prisma } from "@/infra/database/prisma.js";

function generateDatabaseUrl(schema: string) {
  if (!env.DATABASE_URL) {
    throw new Error("Plase provide a DATABASE URL.");
  }

  const url = new URL(process.env.DATABASE_URL!);

  url.searchParams.set("schema", schema);

  return url.toString();
}

export default (<Environment>{
  name: "prisma",
  viteEnvironment: "ssr",

  async setup() {
    const schema = randomUUID();
    const databaseUrl = generateDatabaseUrl(schema);

    process.env.DATABASE_URL = databaseUrl;

    execSync("npx prisma db push");

    return {
      async teardown() {
        await prisma.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);

        await prisma.$disconnect();
      },
    };
  },
});
