import { asyncHandler } from '../utils/asyncHandler.js';
import { apiResponse } from '../utils/apiResponse.js';
import { apiError } from '../utils/apiError.js';
import { Tweet } from '../models/tweet.model.js';
import { User } from '../models/user.model.js';
import mongoose from 'mongoose';

//aggregate paginate in this controller
const getAllTweet = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;

  if (!(page && limit)) {
    throw new apiError(400, 'page and limit are required fields');
  }

  const allTweetPipe = Tweet.aggregate([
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
              avatar: 1,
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
  ]);

  const options = {
    page: Number(page),
    limit: Number(limit),
  };

  const allTweet = await Tweet.aggregatePaginate(allTweetPipe, options);

  if (!allTweet) {
    throw new apiError(400, 'no tweets found');
  }

  return res
    .status(200)
    .json(new apiResponse(200, allTweet, 'all tweets fetched successfully.'));
});

const getAllUser = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;

  if (!(page && limit)) {
    throw new apiError(400, 'page and limit are required fields');
  }

  const userId = new mongoose.Types.ObjectId(req?.user?._id);

  const allUserPipe = User.aggregate([
    {
      $match: {
        _id: { $ne: userId },
      },
    },
    {
      $project: {
        _id: 1,
        fullname: 1,
        username: 1,
        email: 1,
        bio: 1,
        avatar: 1,
        publicId: 1,
        createdAt: 1,
        updatedAt: 1,
      },
    },
  ]);

  const options = {
    page: Number(page),
    limit: Number(limit),
  };

  const allUser = await User.aggregatePaginate(allUserPipe, options);

  if (allUser === null || allUser === undefined) {
    throw new apiError(400, 'no tweets found');
  }

  return res
    .status(200)
    .json(new apiResponse(200, allUser, 'all user fetched successfully.'));
});

export { getAllTweet, getAllUser };
