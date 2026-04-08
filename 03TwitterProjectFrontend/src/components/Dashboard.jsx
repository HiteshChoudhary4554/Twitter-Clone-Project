import React, { useEffect, useState } from "react";
import HomeBar from "./HomeBar.jsx";
import CreateTweet from "./CreateTweet.jsx";
import ViewTweet from "./ViewTweet.jsx";
import Contact from "./Contact.jsx";
import { Dashboard as dashboard } from "../db/dashboardClass.js";

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    async function fetchTweet() {
      const response = await dashboard.allTweet({ page: 1, limit: 3 });
      setTweets(response.data.docs);
      setLoading(false);
    }
    fetchTweet();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-full flex">
      <div className="grow w-[68%] overflow-y-scroll">
        <div className="border-b border-gray-400/40 py-2 sticky top-0 z-40 bg-white">
          <HomeBar />
        </div>
        <div className=" border-gray-400/40 border-b py-3">
          <CreateTweet />
        </div>
        <div>
          {tweets.map((tweet) => (
            <div key={tweet._id} className="border-gray-400/40 border-b py-3">
              <ViewTweet tweet={tweet} />
            </div>
          ))}
        </div>
      </div>
      <div className="border-2 w-[32%] py-2 border-l border-gray-400/40 ">
        <Contact />
      </div>
    </div>
  );
}

export default Dashboard;
