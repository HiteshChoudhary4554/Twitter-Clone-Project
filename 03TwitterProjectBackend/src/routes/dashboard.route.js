import { Router } from 'express';
import { verifyJwt } from '../Middlewares/auth.middleware.js';
import { getAllTweet, getAllUser } from '../controllers/dashboard.controller.js';

const dashboardRouter = Router();

dashboardRouter.route('/all/tweets').get(verifyJwt, getAllTweet);
dashboardRouter.route('/all/user').get(verifyJwt, getAllUser);

export { dashboardRouter };
 