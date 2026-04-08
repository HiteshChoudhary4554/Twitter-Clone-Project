import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

// use middlewares

app.use(
  cors({
    origin: ["https://twitter-clone-project-nine.vercel.app", 'http://localhost:5173'],
    credentials: true,
  }),
);

app.use(express.json({ limit: '16kb' }));

app.use(express.urlencoded({ extended: true, limit: '16kb' }));

app.use(express.static('/public'));

app.use(cookieParser());

// import all routes
import { userRouter } from './routes/user.route.js';
import { tweetRouter } from './routes/tweet.route.js';
import { likeRouter } from './routes/like.route.js';
import { subscriptionRouter } from './routes/subscription.route.js';
import { healthCheckRouter } from './routes/healthCheck.route.js';
import { dashboardRouter } from './routes/dashboard.route.js';

app.use('/api/v2/user', userRouter);
app.use('/api/v2/tweet', tweetRouter);
app.use('/api/v2/like', likeRouter);
app.use('/api/v2/subscription', subscriptionRouter);
app.use('/api/v2/health-check', healthCheckRouter);
app.use('/api/v2/dashboard', dashboardRouter);

export { app };
