import { v2 as cloudinary } from 'cloudinary';
import { apiError } from './apiError.js';

const removeCloudinaryImage = async (publicId) => {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_KEY,
      api_key: process.env.API_KEY,
      api_secret: process.env.API_SECRET,
    });

    if (!publicId) {
      throw new apiError(400, 'please provide a valid public id..');
    }

    const response = await cloudinary.uploader.destroy(publicId, {
      resource_type: 'image',
    });

    if (!response) {
      return false;
    }
    return true;
  } catch (error) {
    console.log(error);
    throw new apiError(
      500,
      'something went wrong while delete cloudinary assets..',
    );
  }
};

export { removeCloudinaryImage };
