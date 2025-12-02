import React from "react";
import errorImg from "../../assets/error-404.png";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="w-11/12 h-screen flex-col mx-auto flex justify-center items-center">
      <img src={errorImg} alt="" />
      <Link className="btn btn-primary" to="/">
        Go Back
      </Link>
    </div>
  );
};

export default ErrorPage;
