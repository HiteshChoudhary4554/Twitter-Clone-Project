import React, { useEffect, useState } from "react";
import Heading from "../components/Heading";
import Input from "../components/Input.jsx";
import { useForm } from "react-hook-form";
import Button from "../components/Button.jsx";
import Textarea from "../components/Textarea.jsx";
import Error from "../components/Error.jsx";
import signUpError from "../utils/FormError.js";
import { useParams } from "react-router-dom";
import { User } from "../db/userClass.js";
import { useNavigate } from "react-router-dom";

function EditProfile() {
  const navigate = useNavigate();
  const { username } = useParams();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await User.getProfile({ username });
        setUser(userData.data);
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [username]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  useEffect(() => {
    // Update form values when user data is fetched
    if (user) {
      setValue("fullname", user.fullname);
      setValue("username", user.username);
      setValue("email", user.email);
      setValue("bio", user.bio);
    }
  }, [user, setValue]);

  const [error, setError] = useState(false);

  const onProfileSubmit = async (data) => {
    setLoading(true);
    setError(false);
    if (data.file.length != 0) {
      const avatar = data.file[0];
      await User.updateAvatar({ avatar });
    }

    await User.updateAccount(data).then((response) => {
      navigate(`/profile/user/${response.data.data.username}`);
    }).catch(() => {
      setError(true);
    }).finally(() => {
      setLoading(false);
    });
  };

  return loading ? (
    "Loading..."
  ) : (
    <div className="px-3 pb-5 w-full">
      <Heading text="Edit account" className="mb-2" />
      <form
        onSubmit={handleSubmit(onProfileSubmit)}
        className="w-full flex gap-2"
      >
        <div className="w-[50%] px-3 bg-gray-50 rounded-lg">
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
        </div>
        <div className="w-[50%] px-4 bg-gray-50 rounded-lg pb-2">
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
            {...register("file")}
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

          <Button type="submit" text="Save" />
        </div>
      </form>
    </div>
  );
}

export default EditProfile;
