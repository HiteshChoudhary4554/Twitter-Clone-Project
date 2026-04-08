import { Router } from 'express';
import {
  changePassword,
  getCurrentUser,
  getUserDetailById,
  loginUser,
  logoutUser,
  refreshAccessToken,
  registerUser,
  updateAccountInfo,
  updateAvatar,
  userVerify,
} from '../controllers/user.controller.js';
import { upload } from '../Middlewares/multer.middleware.js';
import { verifyJwt } from '../Middlewares/auth.middleware.js';

const userRouter = Router();

userRouter.route('/register').post(upload.single('avatar'), registerUser);
userRouter.route('/login').post(upload.none(), loginUser);
userRouter.route('/logout').delete(verifyJwt, logoutUser);
userRouter.route('/get-current/user').get(verifyJwt, getCurrentUser);
userRouter
  .route('/update-avatar')
  .patch(verifyJwt, upload.single('avatar'), updateAvatar);
userRouter
  .route('/update/account-info')
  .patch(verifyJwt, upload.none(), updateAccountInfo);
userRouter.route('/refresh/access-token').get(refreshAccessToken);
userRouter
  .route('/change/password')
  .patch(verifyJwt, upload.none(), changePassword);
userRouter.route('/profile/:username').get(verifyJwt, getUserDetailById);
userRouter.route('/access/verify').get(userVerify);

export { userRouter };
