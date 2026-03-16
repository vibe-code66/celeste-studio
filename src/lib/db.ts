// Prisma client - will be initialized once DATABASE_URL is configured
// For now, the app uses static data from lib/properties.ts
// Run `npx prisma generate` after setting DATABASE_URL to enable this

export function getPrismaClient() {
  if (!process.env.DATABASE_URL) {
    console.warn("DATABASE_URL not set - using static data");
    return null;
  }
  return null;
}
