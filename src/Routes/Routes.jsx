import React from 'react';
import { createBrowserRouter} from "react-router";
import Root from '../components/pages/Root/Root';
import AllApps from '../components/pages/AllApps';
import InstallationDetails from '../components/pages/InstallationDetails';
import AppDetails from '../components/pages/AppDetails';
import Home from '../components/Home/Home';
import ErrorPage from '../components/pages/Errorpage';

// named export
const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/apps',
        element: <AllApps />,
      },
      {
        path: '/installationDetails',
        element: <InstallationDetails />,
      },
      {
        path: '/appDetails/:id',
        element: <AppDetails />,
      },
    ],
  },
  //   {
  //     path: '*',
  //     element: <ErrorPage />,
  //   },
])

export default router