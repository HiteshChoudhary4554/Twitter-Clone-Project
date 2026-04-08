import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Tweet } from "../db/tweetClass.js";
import Button from "../components/Button.jsx";
import Heading from "../components/Heading.jsx";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import signUpError from "../utils/FormError";
import Editor from "../components/Editor.jsx";
import Error from "../components/Error.jsx";

function EditTweet() {
  const { tweetId } = useParams();
  const navigate = useNavigate();
  const [loader, setLoader] = React.useState(false);
  const [error, setError] = React.useState(false);
  const {
    handleSubmit,
    formState: { errors },
    control,
    setValue,
  } = useForm();

  const onSubmit = async (data) => {
    setLoader(true);
    setError(false);
    Tweet.updateTweet({ id: tweetId, content: data.content })
      .then(() => {
        navigate("/", { replace: true });
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setLoader(false);
      });
    console.log(data);
  };

  useEffect(() => {
    async function fetchTweet(tweetId) {
      const tweet = await Tweet.getTweetById({ id: tweetId });
      setValue("content", tweet.data.content);
    }
    fetchTweet(tweetId);
  }, [tweetId, setValue]);

  return (
    <div className="bg-gray-100 border border-white h-full w-full">
      <div
        onClick={() => {
          if (window.history.length > 1) {
            navigate(-1);
          } else {
            navigate("/"); // fallback page
          }
        }}
        className="w-20 mt-1 ml-1 rounded-2xl"
      >
        <Button text={"Back"} className="bg-emerald-600" />
      </div>
      <div className="bg-white rounded-2xl w-[60%] px-10 shadow-lg pt-2 pb-4 mx-auto">
        <Heading text="Create a Tweet" className="my-3" />
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <Controller
              name="content"
              rules={{
                required: signUpError.content.required,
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
          </div>

          {errors?.content && <Error error={errors?.content?.message} />}

          {/* // Functionality to edit image can be added later */}
          {/* <Heading text="Tweet Image" className="mt-5 mb-3" />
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
          /> */}

          {error && (
            <Error
              error="Something went wrong while creating tweet.."
              className="text-center mb-1"
            />
          )}
          <Button
            type="submit"
            text={loader ? "Updating Post.." : "Update Tweet"}
          />
        </form>
      </div>
    </div>
  );
}
export default EditTweet;
