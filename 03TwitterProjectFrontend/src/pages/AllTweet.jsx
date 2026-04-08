import React, { useEffect, useState } from "react";
import ViewTweet from "../components/ViewTweet";
import { Dashboard as dashboard } from "../db/dashboardClass.js";

function AllTweet() {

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
    <div>
      <div className="flex flex-col justify-center items-center h-screen">
        <div className="h-full bg-white py-3 px-10 overflow-y-scroll">
          <div>
            {tweets.map((tweet) => (
              <div key={tweet._id} className="border-gray-400/40 border-b py-3">
                <ViewTweet tweet={tweet} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllTweet;
