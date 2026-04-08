import { mongoose } from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    username: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim: true,
      index: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'password is required'],
    },
    bio: {
      type: String,
    },
    avatar: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    refreshToken: {
      type: String,
    },
  },
  { timestamps: true },
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateAccessToken = function () {
  const token = jwt.sign(
    {
      _id: this._id,
      username: this.username,
      email: this.email,
    },
    process.env.ACCESS_TOKEN_PRIVATE_KEY,
    {
      expiresIn: process.env.ACCESS_TOKEN_LIMIT,
    },
  );
  return token;
};

userSchema.methods.generateRefreshToken = async function () {
  const token = jwt.sign(
    {
      _id: this._id,
      username: this.username,
    },
    process.env.REFRESH_TOKEN_PRIVATE_KEY,
    {
      expiresIn: process.env.REFRESH_TOKEN_LIMIT,
    },
  );

  this.refreshToken = token;
  await this.save({ validateBeforeSave: false });
  return token;
}; 

userSchema.plugin(aggregatePaginate);
export const User = mongoose.model('User', userSchema);
