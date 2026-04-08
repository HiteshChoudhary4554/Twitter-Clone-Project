import React, { useState } from "react";
import Button from "../components/Button.jsx";
import Heading from "../components/Heading.jsx";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Tweet } from "../db/tweetClass.js";
import Input from "../components/Input.jsx";
import Editor from "../components/Editor.jsx";
import signUpError from "../utils/FormError.js";
function UserCreateTweet() {
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(false);
  {
    loader, error; 
  }
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();

  const onSubmit = async (data) => {
    setError(false);
    setLoader(true)
    Tweet.createTweet(data)
      .then(() => {
        navigate("/", { replace: true });
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoader(false);
      });
  };

  return (
    <div className="bg-gray-100 border border-white h-full w-full">
      <div
        onClick={() => {
          navigate("/", { replace: true });
        }}
        className="w-20 mt-1 ml-1 rounded-2xl"
      >
        <Button text={"Back"} className="bg-emerald-600" />
      </div>
      <div className="bg-white rounded-2xl w-[60%] px-10 shadow-lg pt-2 pb-4 mx-auto">
        <Heading text="Create a Tweet" className="my-3" />
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="content"
            rules={{
              required: "content required",
            }}
            control={control}
            render={({ field }) => {
              return (
                <Editor
                  placeholder="write your tweet..."
                  content={field.value}
                  handleBlur={field.onChange}
                />
              );
            }}
          />

          {errors?.content && <Error error={errors?.content?.message} />}

          <Heading text="Tweet Image" className="mt-5 mb-3" />
          <p className={`opacity-60 w-full text-[14px] mb-3`}>
            Please ensure your image details are correct. This information may
            be visible to other following users..
          </p>
          <Input
            type="file"
            name="file"
            height="10"
            placeholder="userProfile"
            divClassName="mb-3 "
            {...register("file", {
              required: false,
            })}
          />

          {error && (
            <Error
              error="Something went wrong while creating tweet.."
              className="text-center mb-1"
            />
          )}
          <Button
            type="submit"
            text={loader ? "Creating Post.." : "Create Tweet"}
          />
        </form>
      </div>
    </div>
  );
}

export default UserCreateTweet;
