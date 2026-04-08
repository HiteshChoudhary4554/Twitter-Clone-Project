import axios, { Axios } from "axios";

class UserClass {
  constructor() {
    this.server = import.meta.env.VITE_SERVER;
  }

  async register({ fullname, username, email, password, bio, file }) {
    try {
      const user = await axios({
        method: "post",
        url: `${this.server}/user/register`,
        data: {
          fullname,
          username,
          email,
          password,
          bio,
          avatar: file[0],
        },
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      console.log("user -------",user);
      
      if (user) {
        try {
          const response = await this.login({ email, password });
          return response;
        } catch (error) {
          return error.message || "error";
        }
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      const user = await axios({
        method: "post",
        url: `${this.server}/user/login`,
        data: {
          email,
          password,
        },
        withCredentials: true,
      });

      return user;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async logout() {
    try {
      const user = await axios({
        method: "delete",
        url: `${this.server}/user/logout`,
        withCredentials: true,
      });
      return user.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async getProfile({ username }) {
    try {
      const profile = await axios({
        method: "get",
        url: `${this.server}/user/profile/${username}`,
        withCredentials: true,
      });

      return profile.data;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async updateAvatar({ avatar }) {
    try {
      console.log(avatar);

      const user = await axios({
        method: "patch",
        url: `${this.server}/user/update-avatar`,
        data: {
          avatar,
        },
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });

      return user;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async updateAccount({ fullname, username, email, bio }) {
    try {
      const user = await axios({
        method: "patch",
        url: `${this.server}/user/update/account-info`,
        data: {
          fullname,
          username,
          email,
          bio,
        },
        withCredentials: true,
      });

      return user;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async refreshAccessToken() {
    try {
      const token = await axios.get(
        `${this.server}/user/refresh/access-token`,
        { withCredentials: true }
      );
      return token;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async updatePassword({ oldPassword, newPassword }) {
    try {
      const user = await axios({
        method: "patch",
        url: `${this.server}/user/change/password`,
        data: {
          oldPassword,
          newPassword,
        },
        withCredentials: true,
      });

      return user;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async currentUser() {
    try {
      const user = await axios.get(`${this.server}/user/get-current/user`, {
        withCredentials: true,
      });
      return user;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async userVerify() {
    try {
      try {
        const response = await axios.get(`${this.server}/user/access/verify`, {
          withCredentials: true,
        });
        return response?.data?.data?.isLoggedIn;
      } catch {
        const response = await this.refreshAccessToken();
        return response?.data?.data?.isLoggedIn;
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}

const User = new UserClass();
export { User };
