import axios from "axios";

class dashboardClass {
  constructor() {
    this.server = import.meta.env.VITE_SERVER;
  }

  async allTweet({ page, limit }) {
    try {
      const tweets = await axios.get(
        `${this.server}/dashboard/all/tweets?page=${page}&limit=${limit}`,{
    withCredentials: true,
  }
      );
      return tweets.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async allUser({ page, limit }) {
    try {
      const allUser = await axios.get(
        `${this.server}/dashboard/all/user?page=${page}&limit=${limit}`,{
    withCredentials: true,
  }
      );

      return allUser.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}

const Dashboard = new dashboardClass();

export { Dashboard };
