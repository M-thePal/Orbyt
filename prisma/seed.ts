import { PrismaClient } from '@prisma/client';
import { seedUsers } from './seeds/user.seed.js';
import { seedCompanies } from './seeds/company.seed.js';
import { seedJobPositions } from './seeds/jobPosition.seed.js';
const prisma = new PrismaClient();

async function main() {
  console.log('START SEEDING🚀');
  await seedUsers();
  await seedCompanies()
  await seedJobPositions()
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
