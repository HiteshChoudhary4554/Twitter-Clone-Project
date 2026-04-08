import { apiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';
import { User } from '../models/user.model.js';
import { apiResponse } from '../utils/apiResponse.js';
import { removeCloudinaryImage } from '../utils/removeCloudinary.js';
import jwt from 'jsonwebtoken';

const generateAccessAndRefreshToken = async (id) => {
  try {
    const user = await User.findById(id);
    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();
    return { accessToken, refreshToken };
  } catch (err) {
    throw new apiError(500, 'something went wrong while generate token..');
  }
};

const registerUser = asyncHandler(async (req, res) => {
  const { fullname, username, email, password, bio } = req.body;
  if (!fullname) {
    throw new apiError(400, 'fullname is required..');
  }

  if (!username) {
    throw new apiError(400, 'username is required..');
  }

  if (!email) {
    throw new apiError(400, 'email is required..');
  }

  if (!password) {
    throw new apiError(400, 'password is required..');
  }

  if (!bio) {
    throw new apiError(400, 'bio is required..');
  }

  const avatarLocalPath = req?.file?.path;

  if (!avatarLocalPath) {
    throw new apiError(400, 'avatar is required..');
  }

  const response = await uploadOnCloudinary(avatarLocalPath, 'avatar');

  if (!response) {
    throw new apiError(400, 'wrong while avatar upload on cloudinary..');
  }

  const userData = await User.create({
    fullname,
    username,
    email,
    password,
    bio,
    avatar: response.url,
    publicId: response.publicId,
  });

  const createdUser = await User.findById(userData._id).select(
    '-password -refreshToken',
  );

  if (!createdUser) {
    throw new apiError(
      500,
      'something went wrong while creating user document..',
    );
  }

  return res
    .status(200)
    .json(new apiResponse(200, createdUser, 'user created successfully..'));
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!(email && password)) {
    throw new apiError(400, 'email and password are required field..');
  }

  const user = await User.findOne({ email });

  if (!user) {
    throw new apiError(400, 'please provide valid password..');
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new apiError(400, 'please provide a correct password..');
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
    user._id,
  );

  const userObj = user.toObject();
  delete userObj.password;

  const options = {
  httpOnly: true,
  secure: false, // local development ke liye false
  sameSite: "lax",
};


  return res
    .cookie('accessToken', accessToken, options)
    .cookie('refreshToken', refreshToken, options)
    .status(200)
    .json(new apiResponse(200, userObj, 'user loginned successfull...'));
});

const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    { _id: req.user._id },
    { $unset: { refreshToken: '' } },
  );

  return res
    .clearCookie('accessToken')
    .clearCookie('refreshToken')
    .status(200)
    .json(new apiResponse(200, {}, 'user logout successfully'));
});

const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select(
    '-password -refreshToken',
  );

  if (!user) {
    throw new apiError(400);
  }

  return res
    .status(200)
    .json(new apiResponse(200, user, 'user fetched successfully..'));
});

const updateAvatar = asyncHandler(async (req, res) => {
  const avatarLocalPath = req?.file?.path;

  if (!avatarLocalPath) {
    throw new apiError(400, 'user profile is manadatory..');
  }

  (await req?.user?.avatar)
    ? await removeCloudinaryImage(req.user.publicId)
    : null;

  const response = await uploadOnCloudinary(avatarLocalPath, 'avatar');

  if (!response) {
    throw new apiError(500, 'something went wrong while uploading image..');
  }

  const user = await User.findByIdAndUpdate(
    { _id: req?.user?._id },
    {
      avatar: response.url,
      publicId: response.publicId,
    },
    {
      new: true,
    },
  ).select('-password -refreshToken');

  if (!user) {
    throw new apiError(400, 'user does not exist in the database');
  }

  return res
    .status(200)
    .json(new apiResponse(200, user, 'user avatar uploaded successfully.'));
});

const updateAccountInfo = asyncHandler(async (req, res) => {
  const { fullname, username, email, bio } = req.body;

  if (!(fullname && username && email && bio)) {
    throw new apiError(400, 'provide all field value..');
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      fullname,
      username,
      email,
      bio,
    },
    {
      new: true,
    },
  ).select('-password -refreshToken');

  if (!user) {
    throw new apiError(400, 'user does not exist in the database..');
  }

  return res
    .status(200)
    .json(new apiResponse(200, user, 'user detailed updated successfully..'));
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    throw new apiError(400, 'refreshToken is provide compulsory..');
  }

  const decodedToken = jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_PRIVATE_KEY,
  );

  if (!decodedToken) {
    throw new apiError(400, 'refresh is invalid...');
  }

  const response = await generateAccessAndRefreshToken(decodedToken._id);

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .cookie('accessToken', response.accessToken, options)
    .cookie('refreshToken', response.refreshToken, options)
    .status(200)
    .json(
      new apiResponse(
        200,
        { isLoggedIn: true },
        'user loginned successfull...',
      ),
    );
});

const changePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  if (!(oldPassword && newPassword)) {
    throw new apiError(400, 'old and new password are required..');
  }

  const user = await User.findById(req?.user?._id);

  const isVerifyPassword = await user.comparePassword(oldPassword);

  if (!isVerifyPassword) {
    throw new apiError(400, 'please provide valid password..');
  }

  user.password = newPassword;
  user.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(new apiResponse(200, {}, 'password updated successfully..'));
});

const getUserDetailById = asyncHandler(async (req, res) => {
  const { username } = req.params;

  if (!username) {
    throw new apiError(400, 'user id is mandatory..');
  }

  const userProfile = await User.aggregate([
    {
      $match: {
        username: username?.toLowerCase(),
      },
    },
    {
      $lookup: {
        from: 'subscriptions',
        localField: '_id',
        foreignField: 'user',
        as: 'followers',
      },
    },
    {
      $lookup: {
        from: 'subscriptions',
        localField: '_id',
        foreignField: 'follower',
        as: 'following',
      },
    },
    {
      $addFields: {
        followersCount: { $size: '$followers' },
        followingCount: { $size: '$following' },
        isFollowedTo: {
          $cond: {
            if: { $in: [req?.user?._id, '$followers.follower'] },
            then: true,
            else: false,
          },
        },
      },
    },
    {
      $project: {
        fullname: 1,
        username: 1,
        email: 1,
        bio: 1,
        avatar: 1,
        followersCount: 1,
        followingCount: 1,
        isFollowedTo: 1,
        createdAt: 1,
        updatedAt: 1,
      },
    },
    {
      $limit: 1,
    },
  ]);
  if (!userProfile || userProfile.length === 0) {
    throw new apiError(404, 'user not found..');
  }
  return res.status(200).json({
    status: 200,
    data: userProfile[0],
    message: 'User profile fetched successfully..',
  });
});

const userVerify = asyncHandler(async (req, res) => {
  const { accessToken } = req.cookies || req.headers.cookie.split('=')[1];  

  if (!accessToken) {
    throw new apiError(400, 'does not exist accessToken..');
  }

  const decodedToken = jwt.verify(
    accessToken,
    process.env.ACCESS_TOKEN_PRIVATE_KEY,
  );

  if (!decodedToken) {
    res
      .status(200)
      .json(
        new apiResponse(
          200,
          { isLoggedIn: false },
          'access token is invalid ...',
        ),
      );
  }

  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        { isLoggedIn: true },
        'user verified successfully...',
      ),
    );
});

export {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
  updateAvatar,
  updateAccountInfo,
  refreshAccessToken,
  changePassword,
  getUserDetailById,
  userVerify,
};
