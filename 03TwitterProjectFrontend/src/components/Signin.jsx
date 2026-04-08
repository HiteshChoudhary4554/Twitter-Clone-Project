import React, { useState } from "react";
import Heading from "../components/Heading";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
import { useForm } from "react-hook-form";
import signUpError from "../utils/FormError.js";
import LinkTag from "../components/LinkTag.jsx";
import Error from "../components/Error.jsx";
import twitterLogo from "../assets/twitterLogo.svg";
import { User } from "../db/userClass.js";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function SigninCom() {
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(null);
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
    setLoader(true);
    User.login(data)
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
    <div className={`pb-3  rounded-[10px] inline-block p-4 w-full`}>
      <img src={twitterLogo} width="45" alt="twitterLogo" className="mb-2" />
      <Heading text="Log in to Twitter" />
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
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
        {errors?.email && (
          <Error error={errors?.email?.message} className="text-center mb-1" />
        )}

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
        {error && (
          <Error
            error="Email and Password are invalid"
            className="text-center mb-1"
          />
        )}

        <Button type="submit" text="Log in" />
        <div className="flex justify-between mt-4">
          <LinkTag text="Forgot password?" className="text-[14px]" />
          <Link to={"/signup"}>
          <LinkTag text="Sign up to Twitter" className="text-[14px]" />
          </Link>
        </div>
      </form>
    </div>
  );
}

export default SigninCom;
