import { execSync } from 'node:child_process';
import './env.js';

execSync('npx prisma migrate deploy', { stdio: 'inherit' });
