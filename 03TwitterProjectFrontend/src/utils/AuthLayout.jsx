import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "../db/userClass.js";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../store/authSlice.js";

function AuthLayout({ authentication = true, children }) {
  const [loader, setLoader] = useState(true);
  let navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.authStatus);

  const dispatch = useDispatch();
  User.userVerify()
    .then(async () => {
      const response = await User.currentUser();
      dispatch(login(response?.data?.data));
    })
    .catch(() => {
      dispatch(logout());
    })
    .finally(() => {
      setLoader(false);
    });

  useEffect(() => {
    if (authentication && !authStatus) {
      navigate("/signin", { replace: true });
    } else if (!authentication && authStatus) {
      navigate("/", { replace: true });
    }
  }, [authentication, authStatus, navigate, children]);

  return loader ? <div>Loading....</div> : children;
}

export default AuthLayout;
