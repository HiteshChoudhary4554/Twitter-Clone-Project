import axios from "axios";

class subscriptionClass {
  constructor() {
    this.server = import.meta.env.VITE_SERVER;
  }

  async followBtn({ userId }) {
    try {
      const response = await axios.post(
        `${this.server}/subscription/follow/btn/${userId}`,
        {},
        {
          withCredentials: true,
        },
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async unfollowBtn({ userId }) {
    try {
      const response = await axios.delete(
        `${this.server}/subscription/unfollow/btn/${userId}`,
        {
          withCredentials: true,
        },
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async followerList({ userId }) {
    try {
      const response = await axios.get(
        `${this.server}/subscription/get/user/follower/list/${userId}`,
        {
          withCredentials: true,
        },
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async followingList({ userId }) {
    try {
      const response = await axios.get(
        `${this.server}/subscription/get/user/following/list/${userId}`,
        {
          withCredentials: true,
        },
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async isFollowed({ userId }) {
    try {
      const response = await axios.get(
        `${this.server}/subscription/is/followed/${userId}`,
        {
          withCredentials: true,
        },
      );
      return response.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  } // /followed/:userId >>> /followed/${userId}
}

const Subscription = new subscriptionClass();
export { Subscription };
