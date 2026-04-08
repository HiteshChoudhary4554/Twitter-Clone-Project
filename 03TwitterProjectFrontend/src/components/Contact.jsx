import React, { useEffect, useState } from "react";
import UserProfile from "./UserProfile";
import { useSelector } from "react-redux";
import { Dashboard } from "../db/dashboardClass.js";

function Contact() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const authStatus = useSelector((state) => state.auth.authStatus);

  useEffect(() => {
    async function fetchUsers() {
      const response = await Dashboard.allUser({ page: 1, limit: 10 });
      setUsers(response.data.docs);
      setLoading(false);
    }
    fetchUsers();
  }, []);

  if (!authStatus) {
    return <div>please Login</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="px-4 flex flex-col gap-5">
      {users?.map((user) => (
        <div key={user.username}>
          <UserProfile user={false} userData={user} />
        </div>
      ))}
    </div>
  );
}

export default Contact;
