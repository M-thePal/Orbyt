import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedCompanies() {
  const companies = await prisma.company.findMany();
  if (companies.length === 0) {
    await prisma.company.create({
      data: {
        name: 'Tapsi',
        representative: { connect: { email: 'tapsi@admin.com' } },
      },
    });
    await prisma.company.create({
      data: {
        name: 'Cafe Bazaar',
        representative: { connect: { email: 'bazaar@admin.com' } },
      },
    });
  }
  console.log('Companies seeded successfully✌️');
}
