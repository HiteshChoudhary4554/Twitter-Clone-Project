import { Router } from 'express';
import { verifyJwt } from '../Middlewares/auth.middleware.js';
import {
  isLike,
  likeBtn,
  tweetLikeCount,
  tweetLikeList,
  unLikeBtn,
} from '../controllers/like.controller.js';

const likeRouter = Router();
likeRouter.route('/like-tweet/:tweetId').post(verifyJwt, likeBtn);
likeRouter.route('/unlike/tweet/:tweetId').delete(verifyJwt, unLikeBtn);
likeRouter.route('/like-count/tweet/:tweetId').get(tweetLikeCount);
likeRouter.route('/like-list/tweet/:tweetId').get(tweetLikeList);
likeRouter.route('/isliked/tweet/:tweetId').get(verifyJwt, isLike)

export { likeRouter };
