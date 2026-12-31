import { z } from 'zod';

const email = z.string().trim().toLowerCase().pipe(z.email());

export const registerSchema = z.object({
  email,
  password: z
    .string()
    .min(8, 'must be at least 8 characters')
    // bcrypt ignores everything after 72 bytes.
    .refine((value) => Buffer.byteLength(value) <= 72, 'is too long'),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'is required'),
});
