import { PrismaPg } from '@prisma/adapter-pg';
import prismaPackage from '../../generated/prisma/index.js';
import { env } from '../config/env.js';

const { PrismaClient } = prismaPackage;
const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });

export const prisma = new PrismaClient({ adapter });
