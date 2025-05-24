import { prisma } from '../prisma/index.js';
import bcrypt from 'bcrypt';

const authenticate = async (email: string, password: string) => {
  const admin = await prisma.user.findUnique({ where: { email } });
  if (admin) {
    const passwordMatches = await bcrypt.compare(password, admin.password);
    if (passwordMatches) {
      return Promise.resolve({
        email: admin.email,
        role: admin.role,
      }); // Returning email and role for session
    }
  }
  return null;
};
export { authenticate };
