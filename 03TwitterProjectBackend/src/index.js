import { connectDB } from './db/index.js';
import dotenv from 'dotenv';
import { app } from './app.js';

dotenv.config({
  path: './.env',
});

connectDB()
  .then(() => {
    console.log('database connected successfully..');
    const PORT = process.env.PORT || 6000;
    app.listen(PORT, (req, res) => {
      console.log('server listen on PORT : ', PORT);
    });
  })
  .catch((error) => {
    console.log('database connection failed...', error);
  });
