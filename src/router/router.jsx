// import { createBrowserRouter } from "react-router";
// import MyProfile from "../pages/MyProfile/MyProfile";
// import HomePage from "../pages/HomePage/HomePage";
// import CategoryToys from "../pages/CategoryToys/CategoryToys";
// import ToysDetails from "../component/ToysDetails/ToysDetails";
// import AuthLayout from "../Layout/AuthLayout";
// import Login from "../pages/Login/Login";
// import Register from "../pages/Register/Register";
// import ErrorPage from "../pages/ErrorPage/ErrorPage";
// import PrivetRoute from "../Provider/PrivetRoute";
// import MyOrder from "../pages/MyOrder/MyOrder";
// import Loading from "../pages/Loading/Loading";
// import AllItems from "../pages/AllItems/AllItems";
// import AboutUs from "../pages/AboutUs/AboutUs";
// import RootLayout from "../Layout/RootLayout";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <RootLayout/>,
//     errorElement: <ErrorPage />,
//     loader: () => fetch("toys.json"),

//     children: [
//       {
//         index:true,
//         element: <HomePage />,
//       },
//       {
//         path: "/category/:id",
//         element: <CategoryToys />,
//         loader: () => fetch("/toys.json"),
//         hydrateFallbackElement:<Loading/>
//       },
//     ],
//   },
//   {
//     path: "/toy-details/:id",
//     element: (
//       <PrivetRoute>
//         <ToysDetails />
//       </PrivetRoute>
//     ),
//     loader: () => fetch("/toys.json"),
//     hydrateFallbackElement:<Loading/>
//   },
//   {
//     path: "/my-order",
//     element: <MyOrder/>,
//   },

//   {
//     path: "/auth",
//     element: <AuthLayout />,
//     errorElement: <ErrorPage />,

//     children: [
//       {
//         path: "/auth/login",
//         element: <Login />,
//       },
//       {
//         path: "/auth/register",
//         element: <Register />,
//       },
//     ],
//   },
//   {
//     path: "/my-profile",
//     element: <MyProfile />,
//   },
//   {
//     path: "/all-items",
//     element: <AllItems/>,
//   },
//   {
//     path: "/aboutUs",
//     element: <AboutUs/>,
//   },
// ]);
// export default router;
