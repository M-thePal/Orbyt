import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export async function seedUsers() {
  const password = await bcrypt.hash('123', 10);
  const superAdmin = await prisma.user.findMany({ where: { role: 'ADMIN' } });
  if (superAdmin.length === 0) {
    await prisma.user.create({
      data: {
        name: 'admin',
        username: 'admin',
        email: 'admin@admin.com',
        password,
        role: 'ADMIN',
      },
    });
    console.log('Admin created');
  }
  const company = await prisma.user.findMany({ where: { role: 'REPRESENTATIVE' } });
  if (company.length === 0) {
    await prisma.user.createMany({
      data: [
        {
          name: 'Cafe Bazaar',
          username: 'bazaar',
          email: 'bazaar@admin.com',
          password,
          role: 'REPRESENTATIVE',
        },
        {
          name: 'Tapsi',
          username: 'tapsi',
          email: 'tapsi@admin.com',
          password,
          role: 'REPRESENTATIVE',
        },
      ],
    });
    console.log('Companies created');
  }
  const interviewee = await prisma.user.findMany({
    where: { role: 'INTERVIEWEE' },
  });
  if (interviewee.length === 0) {
    await prisma.user.createMany({
      data: [
        {
          name: 'Matin',
          username: 'matin',
          email: 'matin@admin.com',
          password,
          role: 'INTERVIEWEE',
        },
        {
          name: 'Sina',
          username: 'sina',
          email: 'sina@admin.com',
          password,
          role: 'INTERVIEWEE',
        },
        {
          name: 'Alireza',
          username: 'alireza',
          email: 'alireza@admin.com',
          password,
          role: 'INTERVIEWEE',
        },
      ],
    });
    console.log('Interviewees created');
  }
  console.log('Users seeded successfully🔥');
}
