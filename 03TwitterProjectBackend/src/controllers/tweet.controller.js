import { apiError } from '../utils/apiError.js';
import { apiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { Tweet } from '../models/tweet.model.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';
import mongoose from 'mongoose';

const createTweet = asyncHandler(async (req, res) => {
  const { content } = req.body;

  if (!content) {
    throw new apiError(400, 'content is mandatory field..');
  }

  const imageLocalPath = req?.file?.path;

  const response = (await imageLocalPath)
    ? await uploadOnCloudinary(imageLocalPath, 'tweetImage')
    : undefined;

  const tweet = await Tweet.create({
    content,
    image: response?.url || null,
    owner: req?.user?._id,
  });

  if (!tweet) {
    throw new apiError(500, 'something went wrong while creating tweet.');
  }

  return res
    .status(200)
    .json(new apiResponse(200, tweet, 'tweet created successfully.'));
});

const getTweetById = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;

  if (!tweetId) {
    throw new apiError(400, 'tweet id is compulsory');
  }

  const tweet = await Tweet.findById(tweetId);

  if (!tweet) {
    throw new apiError(400, 'provide valid tweet id..');
  }

  return res
    .status(200)
    .json(new apiResponse(200, tweet, 'tweet is fetched successfully..'));
});
// use aggregate-paginate to get all tweets of a user
const getAllUserTweet = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { page, limit } = req.query;

  if (!(page && limit)) {
    throw new apiError(400, 'page and limit are required fields');
  }

  const skip = (Number(page) - 1) * Number(limit);

  if (!userId) {
    throw new apiError(400, 'userId is required..');
  }

  const tweets = await Tweet.aggregate([
    {
      $match: {
        owner: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
    {
      $lookup: {
        from: 'users',
        localField: 'owner',
        foreignField: '_id',
        as: 'owner',
        pipeline: [
          {
            $project: {
              _id: 1,
              fullname: 1,
              username: 1,
              email: 1,
              bio: 1,
              avatar: 1,
              publicId: 1,
            },
          },
        ],
      },
    },
    {
      $addFields: {
        owner: {
          $first: '$owner',
        },
      },
    },
    {
      $skip: skip,
    },
    {
      $limit: Number(limit),
    },
  ]);

  if (!tweets) {
    throw new apiError(400, 'userId does not exist in the database.');
  }

  return res
    .status(200)
    .json(new apiResponse(200, tweets, 'user tweet fetched successfully..'));
});

const updateTweet = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;
  const { content } = req.body;

  if (!content) {
    throw new apiError(400, 'content is mandatory..');
  }

  if (!tweetId) {
    throw new apiError(400, 'tweetId is mandatory..');
  }

  const tweet = await Tweet.findByIdAndUpdate(
    tweetId,
    {
      content,
    },
    {
      new: true,
    },
  );

  if (!tweet) {
    throw new apiError(500, 'something went wr');
  }

  return res
    .status(200)
    .json(new apiResponse(200, tweet, 'tweet updated successfully..'));
});

const deleteTweet = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;

  if (!tweetId) {
    throw new apiError(400, 'tweetid is required field.');
  }

  const deletedTweet = await Tweet.findByIdAndDelete(tweetId);

  if (!deletedTweet) {
    throw new apiError(400, 'provide valid tweetId');
  }

  return res
    .status(200)
    .json(new apiResponse(200, {}, 'tweet deleted successfully..'));
});

export { createTweet, getTweetById, getAllUserTweet, updateTweet, deleteTweet };
