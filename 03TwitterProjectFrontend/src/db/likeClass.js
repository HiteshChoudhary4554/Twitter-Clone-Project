import axios from "axios";

class likeClass {
  constructor() {
    this.server = import.meta.env.VITE_SERVER;
  }

  async like({ id }) {
    try {
      const like = await axios.post(`${this.server}/like/like-tweet/${id}`,{}, {
        withCredentials: true,
      });
      return like.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async unLike({ id }) {
    try {
      const result = await axios.delete(
        `${this.server}/like/unlike/tweet/${id}`,
        {
          withCredentials: true,
        },
      );
      return result.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async likeCount({ id }) {
    try {
      const count = await axios.get(
        `${this.server}/like/like-count/tweet/${id}`,
        {
          withCredentials: true,
        },
      );

      return count.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async likeList({ id }) {
    try {
      const list = await axios.get(
        `${this.server}/like/like-list/tweet/${id}`,
        {
          withCredentials: true,
        },
      );
      return list.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async isLiked({ id }) {
    try {
      const response = await axios.get(
        `${this.server}/like/isliked/tweet/${id}`,
        {
          withCredentials: true,
        },
      );
      return response.data.data.isLiked;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}

const Like = new likeClass();

export { Like };
