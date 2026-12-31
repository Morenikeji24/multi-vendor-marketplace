import { config } from 'dotenv';

// Real environment variables (e.g. in CI) win over the file.
config({ path: '.env.test', quiet: true });

// The tests delete data, so refuse to run against anything but a test database.
const url = process.env.DATABASE_URL;
if (!url || !new URL(url).pathname.endsWith('_test')) {
  throw new Error('DATABASE_URL must point to a database whose name ends in "_test"');
}
