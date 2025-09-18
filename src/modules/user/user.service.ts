import { prisma } from '../../prisma/index.js';

export class UserService {
  async findAll() {
    return prisma.user.findMany()
  }

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } })
  }
}