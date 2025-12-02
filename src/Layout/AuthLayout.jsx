import React from "react";
import Navbar from "../component/Navbar/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../component/Footer/Footer";
import Loading from "../pages/Loading/Loading";

const AuthLayout = () => {
  const { state } = useNavigation();
  return (
    <div className="min-h-screen">
      <header>
        <Navbar />
      </header>

      <main className="w-11/12 mx-auto min-h-screen flex justify-center items-center">
        {state == "loading" && <Loading />}
        <Outlet></Outlet>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default AuthLayout;
