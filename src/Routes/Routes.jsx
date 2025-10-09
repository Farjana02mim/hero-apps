import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../components/pages/Root/Root";
import AllApps from "../components/pages/AllApps";
import AppDetails from "../components/pages/AppDetails";
import Home from "../components/Home/Home";
import Wishlist from "../components/pages/Wishlist";
import Errorpage from "../components/pages/Errorpage"
import RingLoading from "../components/RingLoading";
import ErrorApp from "../components/pages/ErrorApp";

// named export
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <Errorpage />,
    hydrateFallbackElement: <RingLoading></RingLoading>,
    children: [
      {
        index: true,
        Component: Home,
        loader: async () => {
          const res = await fetch("/homepage.json");
          return res.json();
        },
      },
      {
        path: "/apps",
        element: <AllApps />,
      },
      {
        path: "/wishlist",
        element: <Wishlist />,
      },
      {
        path: "/appDetails/:id",
        element: <AppDetails />,
      },
       {
        path: "/apps/*",
        element: <ErrorApp />,
      },
      {
        path: "*",
        element: <Errorpage />,
      },
    ],
  },
]);

export default router;
