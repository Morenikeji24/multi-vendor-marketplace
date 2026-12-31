import { Router } from 'express';
import { healthCheck } from '../../controllers/health.controller.js';
import { authRouter } from './auth.routes.js';

export const v1Router = Router();

v1Router.get('/health', healthCheck);
v1Router.use('/auth', authRouter);
