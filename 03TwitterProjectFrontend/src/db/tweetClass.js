import axios, { Axios } from "axios";

class tweetClass {
  constructor() {
    this.server = import.meta.env.VITE_SERVER;
  }

  async createTweet({ content, file }) {
    try {
      const tweet = await axios({
        method: "post",
        url: `${this.server}/tweet/create-tweet`,
        data: {
          content,
          image: file[0] || "",
        },
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      return tweet;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async getTweetById({ id }) {
    try {
      const tweet = await axios.get(`${this.server}/tweet/get-tweet/${id}`, {
        withCredentials: true,
      });
      return tweet.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async allTweetByUserId({ id, page, limit }) {
    try {
      const tweets = await axios({
        method: "get",
        url: `${this.server}/tweet/all-tweet/${id}?page=${page}&limit=${limit}`,
        withCredentials: true,
      });

      return tweets.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async updateTweet({ id, content }) {
    try {
      const tweet = await axios({
        method: "patch",
        url: `${this.server}/tweet/update/tweet/${id}`,
        data: {
          content,
        },
        withCredentials: true,
      });

      return tweet.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async deleteTweet({ id }) {
    try {
      const tweet = await axios.delete(
        `${this.server}/tweet/delete/tweet/${id}`,
        { withCredentials: true },
      );

      return tweet;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}

const Tweet = new tweetClass();
export { Tweet };
