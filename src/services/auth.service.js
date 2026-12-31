import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { HttpError } from '../lib/HttpError.js';
import { prisma } from '../lib/prisma.js';

const SALT_ROUNDS = 12;
const DUMMY_HASH = bcrypt.hashSync('dummy-password', SALT_ROUNDS);
const publicFields = { id: true, email: true, createdAt: true };

const createToken = (userId) =>
  jwt.sign({}, env.JWT_SECRET, {
    subject: String(userId),
    expiresIn: env.JWT_EXPIRES_IN,
  });

export const registerUser = async ({ email, password }) => {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const user = await prisma.user.create({
      data: { email, passwordHash },
      select: publicFields,
    });

    return { user, token: createToken(user.id) };
  } catch (error) {
    if (error.code === 'P2002') {
      throw new HttpError(409, 'Email already registered');
    }
    throw error;
  }
};

export const authenticateUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  const passwordMatches = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

  if (!user || !passwordMatches) {
    throw new HttpError(401, 'Invalid email or password');
  }

  return { token: createToken(user.id) };
};

export const getUserById = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicFields,
  });

  if (!user) throw new HttpError(404, 'User not found');
  return user;
};
