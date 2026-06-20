import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env["DATABASE_URL"]! });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.department.createMany({
    data: [
      { name: "営業部" },
      { name: "開発部" },
      { name: "総務部" },
      { name: "人事部" },
    ],
    skipDuplicates: true,
  });

  await prisma.position.createMany({
    data: [
      { name: "部長" },
      { name: "課長" },
      { name: "係長" },
      { name: "一般" },
    ],
    skipDuplicates: true,
  });

  console.log("Seeding completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
