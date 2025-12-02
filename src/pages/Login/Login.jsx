import React, { use, useContext, useRef, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../../Provider/AuthProvider";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const { signUpGoogle, signInGoogle, setUser, forgotPasswordFunc } =
    use(AuthContext);
  const [eye, setEye] = useState(false);
  const navigate = useNavigate();
  const emailRef = useRef(null);

  const handleGoogleSignin = () => {
    signUpGoogle()
      .then((result) => {
        const user = result.user;
        setUser(user);
        toast.success("your account is success");
        navigate("/category/1");

        // console.log(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorMessage);
        // ..
      });
  };

  const handleEye = () => {
    // console.log("onclick");
    setEye(!eye);
  };

  const handleEmailSignin = (e) => {
    e.preventDefault();
    const form = e.target;

    const email = form.email.value;
    const password = form.password.value;
    // console.log(email, password);

    signInGoogle(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        // console.log(user);

        toast.success("your account is success");
        // console.log(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorMessage);
        // ..
      });
  };

  const handleForgotPassword = () => {
    const email = emailRef.current.value;
    if (!email) {
      toast.error("please giv your email address");
      return;
    }
    forgotPasswordFunc(email)
      .then(() => {
        toast.success("Password reset email sent!");
        // console.log(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorMessage);
        // ..
      });
  };

  return (
    <div>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-2xl font-bold text-center">Login your account</h1>
          <form onSubmit={handleEmailSignin}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                ref={emailRef}
                type="email"
                name="email"
                className="input"
                placeholder="Email"
              />
              <div className="relative">
                <label className="label">Password</label>
                <button
                  type="button"
                  onClick={handleEye}
                  className="btn bg-transparent outline-0 border-0 absolute top-[20px] right-[0px] z-10"
                >
                  {eye ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                </button>
                <input
                  type={eye ? "text" : "password"}
                  name="password"
                  className="input"
                  placeholder="Password"
                />
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="link link-hover"
                >
                  Forgot password?
                </button>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>
            </fieldset>
          </form>
          <button onClick={handleGoogleSignin} className="btn btn-primary mt-4">
            <FcGoogle /> SignUp With Google
          </button>

          <p className="text-lg font-medium text-center">
            You have a don't account pleas{" "}
            <Link className="text-blue-700 hover:underline" to="/auth/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
