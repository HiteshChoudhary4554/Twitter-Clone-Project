import { Router } from 'express';
import { apiHealthCheck } from '../controllers/healthCheck.controller.js';
const healthCheckRouter = Router();

healthCheckRouter.route('/api-health-check').get(apiHealthCheck);

export { healthCheckRouter };   
