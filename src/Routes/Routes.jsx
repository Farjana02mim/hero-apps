import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../components/pages/Root/Root";
import AllApps from "../components/pages/AllApps";
import AppDetails from "../components/pages/AppDetails";
import Home from "../components/Home/Home";
import ErrorPage from "../components/pages/Errorpage";
import Wishlist from "../components/pages/Wishlist";

// named export
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        index: true,
        Component: Home,
        loader: async () => {
          const res = await fetch("./homepage.json");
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
    ],
  },
]);

export default router;
