import { apiError } from '../utils/apiError.js';
import { Like } from '../models/like.model.js';
import { apiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import mongoose from 'mongoose';

const likeBtn = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;
  const userId = req?.user?._id;

  if (!(tweetId && userId)) {
    throw new apiError(400, 'Missing required fields');
  }

  const existed = await Like.aggregate([
    {
      $match: {
        user: userId,
        tweet: new mongoose.Types.ObjectId(tweetId),
      },
    },
  ]);

  if (existed.length > 0) {
    throw new apiError(400, 'already like this tweet.');
  }

  const result = await Like.create({
    tweet: tweetId,
    user: userId,
  });

  if (!result) {
    throw new apiError(res, 500, 'Like creation failed');
  }

  return res
    .status(201)
    .json(new apiResponse(200, result, 'Like created successfully'));
});

const unLikeBtn = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;
  const userId = req?.user?._id;

  if (!(tweetId && userId)) {
    throw new apiError(400, 'Missing required fields');
  }
  const result = await Like.findOneAndDelete({
    tweet: tweetId,
    user: userId,
  });

  if (!result) {
    throw new apiError(res, 500, 'unlike failed');
  }
  return res
    .status(200)
    .json(new apiResponse(200, result, 'unlike successfully'));
});

const tweetLikeCount = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;
  if (!tweetId) {
    throw new apiError(400, 'Missing required fields');
  }
  const totalLike = await Like.aggregate([
    {
      $match: {
        tweet: new mongoose.Types.ObjectId(tweetId),
      },
    },
    {
      $group: {
        _id: null,
        likeCount: { $sum: 1 },
      },
    },
  ]);

  if (!totalLike) {
    throw new apiError(res, 500, 'Fetching likes failed');
    console.log(totalLike)
  }
  return res
    .status(200)
    .json(new apiResponse(200, totalLike[0], 'Likes fetched successfully'));
});

//add aggregation pipeline
const tweetLikeList = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;

  if (!tweetId) {
    throw new apiError(400, 'user id is required..');
  }

  const likeList = await Like.aggregate([
    {
      $match: {
        tweet: new mongoose.Types.ObjectId(tweetId),
      },
    },
  ]);

  if (likeList === null && likeList === undefined) {
    throw new apiError(400, 'please provide a valid tweetId..');
  }

  return res
    .status(200)
    .json(new apiResponse(200, likeList, 'Like List fetched successfully..'));
});

const isLike = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;
  const userId = req?.user?._id;
  if (!(tweetId && userId)) {
    throw new apiError(400, 'Missing required fields');
  }

  const existed = await Like.aggregate([
    {
      $match : {
        user: userId,
        tweet: new mongoose.Types.ObjectId(tweetId),
      }
    }
  ])
  
  let response = { isLiked: false };

  if (existed.length > 0) {
    response.isLiked = true;
  }

  return res
    .status(200)
    .json(new apiResponse(200, response, 'Like status fetched successfully'));
});
export { likeBtn, unLikeBtn, tweetLikeCount, tweetLikeList, isLike };
