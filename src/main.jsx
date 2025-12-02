import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { ToastContainer } from "react-toastify";

import AllItems from "./pages/AllItems/AllItems.jsx";
import RootLayout from "./Layout/RootLayout.jsx";
import HomePage from "./pages/HomePage/HomePage.jsx";

import AuthProvider from "./Provider/AuthProvider.jsx";
import ErrorPage from "./pages/ErrorPage/ErrorPage.jsx";
import Loading from "./pages/Loading/Loading.jsx";
import AboutUs from "./pages/AboutUs/AboutUs.jsx";
import AuthLayout from "./Layout/AuthLayout.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import ToysDetails from "./component/ToysDetails/ToysDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
        loader: () => fetch("/toys.json"),
        hydrateFallbackElement: <Loading />,
      },

      {
        path: "/toy-details/:id",
        element:<ToysDetails />,

        loader: () => fetch("/toys.json"),
        hydrateFallbackElement: <Loading />,
      },

      {
        path: "/about-us",
        Component: AboutUs,
      },
      {
        path: "/all-items",
        Component: AllItems,
        loader: () => fetch("/toys.json"),
        hydrateFallbackElement: <Loading />,
      },
      // {
      //   path: "/register",
      //   Component: Register,
      // },
      // {
      //   path: "/login",
      //   Component: Login,
      // },

      {
        path: "/auth",
        element: <AuthLayout />,
        errorElement: <ErrorPage />,

        children: [
          {
            path: "/auth/login",
            element: <Login />,
          },
          {
            path: "/auth/register",
            element: <Register />,
          },
        ],
      },
      // {
      //   path: "myHabit",
      //   element: (
      //     <PrivateRoute>
      //       <MyHabits></MyHabits>{" "}
      //     </PrivateRoute>
      //   ),
      // },
      // {
      //   path: "/addHabit",
      //   element: (
      //     <PrivateRoute>
      //       <AddHabit />
      //     </PrivateRoute>
      //   ),
      // },
      // {
      //   path: "/habitDetails/:id",
      //   loader: ({ params }) =>
      //     fetch(`https://habit-hero-api-server.vercel.app/habits/${params.id}`),
      //   hydrateFallbackElement: <LoadingSpin></LoadingSpin>,
      //   element: (
      //     <PrivateRoute>
      //       <HabitDetails></HabitDetails>
      //     </PrivateRoute>
      //   ),
      // },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </AuthProvider>
  </StrictMode>
);
