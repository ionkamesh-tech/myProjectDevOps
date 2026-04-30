import bcrypt from 'bcryptjs';
import { prisma } from '../config/database.js';
import { signToken } from '../utils/jwt.js';
import { AppError, UnauthorizedError } from '../utils/errors.js';

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export const authService = {
  async register(dto: RegisterDto) {
    const existing = await prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) throw new AppError('Email already in use', 409);

    const hashedPassword = await bcrypt.hash(dto.password, 12);

    const user = await prisma.user.create({
      data: { name: dto.name, email: dto.email, password: hashedPassword },
      select: { id: true, name: true, email: true, createdAt: true },
    });

    const token = signToken({ userId: user.id, email: user.email });
    return { token, user };
  },

  async login(dto: LoginDto) {
    const user = await prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedError('Invalid email or password');

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedError('Invalid email or password');

    const token = signToken({ userId: user.id, email: user.email });
    const { password: _pw, ...safeUser } = user;
    return { token, user: safeUser };
  },

  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    if (!user) throw new UnauthorizedError();
    return user;
  },
};
