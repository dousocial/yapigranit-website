import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

// Postgres bağlantısı. DATABASE_URL yoksa (ör. yerelde .env doldurulmadıysa)
// client yine oluşur; sorgular hata verir ve sayfalar bunu yakalayıp boş
// liste gösterir. Formlar e-posta göndermeye devam eder.
function createClient() {
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL ?? "",
  });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
