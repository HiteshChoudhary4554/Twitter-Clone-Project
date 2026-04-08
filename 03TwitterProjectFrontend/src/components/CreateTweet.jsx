import React, { useState } from "react";
import Button from "./Button";
import image from "../assets/tweet/image.svg";
import gif from "../assets/tweet/gif.svg";
import schedule from "../assets/tweet/schedule.svg";
import smile from "../assets/tweet/smile.svg";
import stats from "../assets/tweet/stats.svg";
import { useForm } from "react-hook-form";
import Textarea from "../components/Textarea.jsx";
import { useSelector } from "react-redux";
import { Tweet } from "../db/tweetClass.js";

function CreateTweet({ className = "" }) {
  const [loading, setLoading] = useState(false);
  const [imageSelect, setImageSelect] = useState(false);

  const user = useSelector((state) => state.auth.userData);
  const { register, handleSubmit, setValue } = useForm({
    defaultValues: {
      content: "",
    },
  });
  const onSubmit = async (data) => {
    setLoading(true);
    await Tweet.createTweet(data);
    setLoading(false);
    window.location.reload();
    setValue("content", "");
  };

  return (
    <div className={` ${className} w-full flex flex-col p-2`}>
      <div className=" flex ">
        <div className="px-2 ">
          <div className="w-11.25 h-11.25 rounded-full overflow-hidden bg-cover bg-center bg-no-repeat">
            <img
              src={user.avatar}
              alt="avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="w-full ">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <div>
                <Textarea
                  name="content"
                  id="34343"
                  className="rounded"
                  {...register("content", {
                    required: true,
                  })}
                />
              </div>
              <div className="flex justify-between items-center h-12">
                <div className=" flex w-[60%] justify-between items-center px-2">
                  <span className="relative">
                    <img
                      src={image}
                      alt="image"
                      className={`${imageSelect ? "bg-green-400 rounded" : ""}`}
                    />
                    <input
                      name="file"
                      type="file"
                      className=" absolute border w-6.25 top-0 opacity-0 hidden-input"
                      {...register("file", {
                        onChange: (e) => {
                          setImageSelect(e.target.files.length > 0);
                        },
                      })}
                    />
                  </span>
                  <span>
                    <img src={gif} alt="gif" />
                  </span>
                  <span>
                    <img src={schedule} alt="schedule" />
                  </span>
                  <span>
                    <img src={smile} alt="smile" />
                  </span>
                  <span>
                    <img src={stats} alt="stats" />
                  </span>
                </div>
                <div className="w-[20%]">
                  <Button
                    type="submit"
                    text={loading ? "adding..." : "Tweet"}
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateTweet;
