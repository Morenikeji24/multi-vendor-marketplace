import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // Not env(): that would make `prisma generate` fail when no .env exists yet.
  datasource: { url: process.env.DATABASE_URL },
});
