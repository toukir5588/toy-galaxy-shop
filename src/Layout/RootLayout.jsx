import React from "react";
import { Outlet, useNavigation } from "react-router";
import Loading from "../pages/Loading/Loading";
import Navbar from "../component/Navbar/Navbar";
import Footer from "../component/Footer/Footer";

const RootLayout = () => {
  const { state } = useNavigation();
  return (
    <div className=" mx-auto">
      <div className=' sticky top-0 z-10'>

      <Navbar/>
      </div>
      <div className=" w-11/12 mx-auto">
        {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
      </div>
      <Footer />
    </div>
  );
};

export default RootLayout;
