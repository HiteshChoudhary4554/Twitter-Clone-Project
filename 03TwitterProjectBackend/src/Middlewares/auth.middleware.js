import { User } from '../models/user.model.js';
import { apiError } from '../utils/apiError.js';
import jwt from 'jsonwebtoken';

const verifyJwt = async (req, res, next) => {
  try {
    const { accessToken } = req.cookies || req.headers.cookie.split('=')[1];    

    if (!accessToken) {
      throw new apiError(400, 'does not exist accessToken..');
    }

    const decodedToken = jwt.verify(
      accessToken,
      process.env.ACCESS_TOKEN_PRIVATE_KEY,
    );

    if (!decodedToken) {
      throw new apiError(400, 'token are not valid');
    }

    const user = await User.findById(decodedToken._id).select(
      '-password -refreshToken',
    );
    
    if (!user) {
      throw new apiError(400, 'invalid user id in the database');
    }

    req.user = user;    

    next();
  } catch (error) {
    throw new apiError(500, 'unauthorized user..');
  }
};

export { verifyJwt };
