import { Router } from 'express';
import {
  clickFollowBtn,
  clickUnfollowBtn,
  getUserFollowerList,
  getUserFollowingList,
  isFollowed,
} from '../controllers/subscription.controller.js';
import { verifyJwt } from '../Middlewares/auth.middleware.js';

const subscriptionRouter = Router();

subscriptionRouter.route('/follow/btn/:userId').post(verifyJwt, clickFollowBtn);

subscriptionRouter
  .route('/get/user/follower/list/:userId')
  .get(getUserFollowerList);

subscriptionRouter
  .route('/get/user/following/list/:userId')
  .get(getUserFollowingList);

subscriptionRouter
  .route('/unfollow/btn/:userId')
  .delete(verifyJwt, clickUnfollowBtn);

subscriptionRouter.route('/is/followed/:userId').get(verifyJwt, isFollowed);

export { subscriptionRouter };
