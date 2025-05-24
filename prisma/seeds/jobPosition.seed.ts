import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedJobPositions() {
  const jobPositions = await prisma.jobPosition.findMany();
  if (jobPositions.length === 0) {
    await prisma.jobPosition.create({
      data: {
        name: 'Backend Developer',
        seniority: 'SENIOR',
        hardSkills: 'NodeJS,Express',
        softSkills: 'Team work',
        company: { connect: { name: 'Tapsi' } },
      },
    });
    await prisma.jobPosition.create({
      data: {
        name: 'Frontend Developer',
        seniority: 'JUNIOR',
        hardSkills: 'HTML,CSS,JS,React',
        softSkills: 'Good communication skill',
        company: { connect: { name: 'Cafe Bazaar' } },
      },
    });
  }
  console.log('Job Positions seeded successfully👌️')
}
