import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";

import { store } from "./store/auth.js";
import { Provider } from "react-redux";
import Home from "../src/pages/Home.jsx";
import AllTweet from "../src/pages/AllTweet.jsx";
import Signin from "../src/pages/Signin.jsx";
import Signup from "../src/pages/Signup.jsx";
import AuthLayout from "../src/utils/AuthLayout.jsx";
import Layout from "../src/utils/Layout.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Profile from "./pages/Profile.jsx";
import UserCreateTweet from "./pages/UserCreateTweet.jsx";
import EditTweet from "./pages/EditTweet.jsx";
import EditProfile from "./pages/EditProfile.jsx";
import FullProfile from "./components/Profile/FullProfile.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route
        path="/"
        element={
          <AuthLayout authentication={false}>
            <Home />
          </AuthLayout>
        }
      />
      <Route
        path="all-tweets"
        element={
          <AuthLayout>
            <AllTweet />
          </AuthLayout>
        }
      />
      <Route
        path="signin"
        element={
          <AuthLayout authentication={false}>
            <Signin />
          </AuthLayout>
        }
      />
      <Route
        path="signup"
        element={
          <AuthLayout authentication={false}>
            <Signup />
          </AuthLayout>
        }
      />
      <Route
        path="contact-us"
        element={
          <AuthLayout authentication={false}>
            <ContactUs />
          </AuthLayout>
        }
      />
      <Route
        path="profile"
        element={
          <AuthLayout>
            <Profile />
          </AuthLayout>
        }
      />
      <Route
        path="profile/user/:username"
        element={
          <AuthLayout>
            <Profile />
          </AuthLayout>
        }
      >
        <Route
          index
          element={
            <AuthLayout>
              <FullProfile />
            </AuthLayout>
          }
        />

        <Route
          path="edit/profile"
          element={
            <AuthLayout>
              <EditProfile />
            </AuthLayout>
          }
        />
      </Route>
      <Route
        path="create/tweet"
        element={
          <AuthLayout>
            <UserCreateTweet />
          </AuthLayout>
        }
      />
      <Route
        path="edit/tweet/:tweetId"
        element={
          <AuthLayout>
            <EditTweet />
          </AuthLayout>
        }
      />
      <Route
        path="/edit/profile"
        element={
          <AuthLayout>
            <EditProfile />
          </AuthLayout>
        }
      />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
);
