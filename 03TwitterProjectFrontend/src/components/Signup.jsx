import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import Heading from "../components/Heading";
import LinkTag from "../components/LinkTag.jsx";
import Error from "../components/Error.jsx";
import signUpError from "../utils/FormError.js";
import Textarea from "../components/Textarea.jsx";
import twitterLogo from "../assets/twitterLogo.svg";
import { User } from "../db/userClass.js";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function SignupCom() {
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
  } = useForm();

  const onSubmit = async (data) => {
    setError(false);
    User.register(data)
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
    <div className={`rounded-[10px] inline-block p-4 w-full`}>
      <img
        src={twitterLogo}
        width="45"
        alt="twitterLogo"
        className="mb-3 mx-auto"
      />
      <Heading text="Create an account" />
      <form onSubmit={handleSubmit(onSubmit)} className="w-full flex">
        <div className="w-[50%] px-3 ">
          <Input
            type="text"
            name="fullname"
            placeholder="Full name"
            divClassName="mt-5 mb-3"
            {...register("fullname", {
              required: signUpError.fullname, // error
            })}
          />
          {errors?.fullname && <Error error={errors?.fullname?.message} />}
          <Input
            type="text"
            name="username"
            placeholder="Username"
            divClassName="mt-5 mb-3"
            {...register("username", {
              required: signUpError.username.required, // error
              maxLength: {
                value: 20,
                message: signUpError.username.maxLength, //error
              },
            })}
          />
          {errors?.username && <Error error={errors?.username?.message} />}
          <Input
            type="email"
            name="email"
            placeholder="Email"
            divClassName="mt-5 mb-3"
            {...register("email", {
              required: signUpError.email.required, // error
              pattern: {
                value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                message: signUpError.email.pattern, //error
              },
            })}
          />
          {errors?.email && <Error error={errors?.email?.message} />}
          <Input
            type="password"
            name="password"
            placeholder="password"
            divClassName="mb-5"
            {...register("password", {
              required: signUpError.password.required, // error
              maxLength: {
                value: 10,
                message: signUpError.password.maxLength, //error ,
              },
              minLength: {
                value: 8,
                message: signUpError.password.minLength, // error
              },
            })}
          />
          {errors?.password && <Error error={errors?.password?.message} />}
          <Link
          to={'/signin'}
          >
          <LinkTag text="Use signin" className="text-[14px]" />
          </Link>
        </div>
        <div className="w-[50%] px-4">
          <Heading text="User profile" className="mt-5 mb-3" />
          <p className={`opacity-60 w-full text-[14px] mb-3`}>
            Please ensure your profile details are correct. This information may
            be visible to other users..
          </p>
          <Input
            type="file"
            name="file"
            height="10"
            placeholder="userProfile"
            divClassName="mb-3 "
            {...register("file", {
              required: signUpError.file.required, // error
            })}
          />
          {errors?.file && <Error error={errors?.file?.message} />}

          <Textarea
            name="bio"
            rows="4"
            placeholder="Write your bio..."
            {...register("bio", {
              required: signUpError.bio.required, // error
            })}
          />
          {errors?.bio && <Error error={errors?.bio?.message} />}
          {error && (
            <Error
              error="Email and Username are already exist"
              className="text-center mb-1"
            />
          )}

          <Button type="submit" text="Sign up" />
        </div>
      </form>
    </div>
  );
}

export default SignupCom;
