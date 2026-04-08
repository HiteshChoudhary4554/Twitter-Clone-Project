import { v2 as cloudinary } from 'cloudinary';
import { asyncHandler } from './asyncHandler.js';
import fs from 'fs';

const uploadOnCloudinary = asyncHandler(async (LocalFilePath, folder) => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_KEY,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
  });

  if (!(LocalFilePath || folder)) {
    return false;
  }

  const response = await cloudinary.uploader.upload(LocalFilePath, {
    folder: `tweetBackend/${folder}`,
    resource_type: 'image',
  });

  if (!response) {
    return false;
  }

  console.log('avatar => ', response.url);

  fs.unlinkSync(LocalFilePath);
  return { url: response.url, publicId: response.public_id };
});

export { uploadOnCloudinary };
