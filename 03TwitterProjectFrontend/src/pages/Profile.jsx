import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { User } from "../db/userClass";
import ProfileUser from '../components/ProfileUser.jsx';
import Contact from '../components/Contact.jsx';
import { useDispatch } from "react-redux";
import { importUsername, clearUsername } from "../store/usernameSlice.js";

function Profile() {
  const dispatch = useDispatch();
  const { username } = useParams();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState();

  useEffect(() => {
    dispatch(clearUsername());
    dispatch(importUsername(username));
  }, [dispatch, username]);

  useEffect(() => {
    async function fetchUser(username) {
      const response = await User.getProfile({ username });
      setUser(response.data);
      setLoading(false);
    }
    fetchUser(username);
  }, [username]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex">
      <div className="grow w-[68%]">
        <ProfileUser user={user} />
      </div>
      <div className="py-2 w-[32%]">
        <Contact />
      </div>
    </div>
  );
}

export default Profile;
