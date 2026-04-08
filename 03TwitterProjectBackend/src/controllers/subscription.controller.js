import { apiError } from '../utils/apiError.js';
import { Subscription } from '../models/subscription.model.js';
import { apiResponse } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import mongoose, { Mongoose } from 'mongoose';

// use aggregation-pipeline to get followers and following lists done
const getUserFollowerList = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const { page, limit } = req.query;

  if (!(page && limit)) {
    throw new apiError(400, 'page and limit are required fields');
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  if (!userId) {
    throw new apiError(res, 400, 'User ID is required');
  }

  const followersList = await Subscription.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $sort: {
        createdAt: 1,
      },
    },
    {
      $skip: skip,
    },
    {
      $limit: Number(limit),
    },
  ]);

  if (!followersList === null || !followersList === undefined) {
    throw new apiError(res, 404, 'No followers found for this user');
  }
  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        followersList,
        'Followers list retrieved successfully',
      ),
    );
});

// use aggregation pipeline
const getUserFollowingList = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  if (!userId) {
    throw new apiError(res, 400, 'User ID is required');
  }
  const followingList = await Subscription.aggregate([
    {
      $match: {
        follower: new mongoose.Types.ObjectId(userId),
      },
    },
  ]);

  if (!followingList === null || !followingList === undefined) {
    throw new apiError(res, 404, 'No following found for this user');
  }
  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        followingList,
        'Following list retrieved successfully',
      ),
    );
});

const clickFollowBtn = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    throw new apiError(400, 'wrong user Id..');
  }

  const result = await Subscription.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        follower: req?.user?._id,
      },
    },
  ]);

  if (result.length > 0) {
    throw new apiError(400, 'already follow this user.');
  }

  const subscription = await Subscription.create({
    user: userId,
    follower: req?.user?._id,
  });

  if (!subscription) {
    throw new apiError(500, 'something went wrong while creating...');
  }

  return res
    .status(200)
    .json(new apiResponse(200, subscription, 'user follow success'));
});

const clickUnfollowBtn = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    throw new apiError(400, 'user id are required field');
  }

  const unFollow = await Subscription.findOneAndDelete({
    user: new mongoose.Types.ObjectId(userId),
    follower: req?.user?._id,
  });

  if (!unFollow) {
    throw new apiError('unfollow successfully..');
  }

  return res
    .status(200)
    .json(new apiResponse(200, {}, 'user unfollow successfully..'));
});

const isFollowed = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    throw new apiError(400, 'user id are required field');
  }

  const result = await Subscription.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
        follower: req?.user?._id,
      },
    },
  ]);

  if (result.length > 0) {
    return res.status(200).json(
      new apiResponse(200,{isFollowed : true},"fetched successfully..")
    )
  }

  return res.status(200)
  .json(
    new apiResponse(200,{isFollowed : false},"fetched successfully..")
  )
});

export {
  getUserFollowerList,
  getUserFollowingList,
  clickFollowBtn,
  clickUnfollowBtn,
  isFollowed
};
