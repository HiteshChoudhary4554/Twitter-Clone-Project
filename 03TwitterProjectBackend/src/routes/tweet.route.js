import { Router } from 'express';
import { verifyJwt } from '../Middlewares/auth.middleware.js';
import { upload } from '../Middlewares/multer.middleware.js';
import {
  createTweet,
  deleteTweet,
  getAllUserTweet,
  getTweetById,
  updateTweet,
} from '../controllers/tweet.controller.js';

const tweetRouter = Router();

tweetRouter
  .route('/create-tweet')
  .post(verifyJwt, upload.single('image'), createTweet);
tweetRouter.route('/get-tweet/:tweetId').get(getTweetById);
tweetRouter.route('/all-tweet/:userId').get(getAllUserTweet);
tweetRouter
  .route('/update/tweet/:tweetId')
  .patch(verifyJwt, upload.none(), updateTweet);
tweetRouter.route('/delete/tweet/:tweetId').delete(verifyJwt, deleteTweet);

export { tweetRouter };
