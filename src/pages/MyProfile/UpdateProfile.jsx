import React, { useContext } from "react";
import userImg from "../../assets/user1.png";
import { AuthContext } from "../../Provider/AuthProvider";
import { Link, NavLink } from "react-router";
import { toast } from "react-toastify";



const UpdateProfile = () => {
  const { user, updateUser,setUser,auth } = useContext(AuthContext);

  const handleUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;
    // console.log(name, photoURL);
    
    // console.log("update profile");
    updateUser({ displayName: name, photoURL: photoURL })
    
      .then(() => {
      toast.success("✅ Profile updated successfully!");
     setUser({...user,displayName: name, photoURL: photoURL})
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        toast.error(errorMessage);
        // ..
      });
  };

  return (
    <div className="flex justify-center items-center">
      <div className="bg-black rounded-2xl min-w-[300px] py-10 px-20">
        {user ? (
          <div className=" ">
            <div className="bg-white rounded-full p-2 m-5">
              {user.photoURL ? (
                <img
                  className="w-[200px] mx-auto rounded-full"
                  src={user.photoURL}
                  alt=""
                />
              ) : (
                <img className="w-[200px]  rounded-full" src={userImg} alt="" />
              )}
            </div>
            <div>
              <h2 className="text-2xl text-white text-center">
                {user?.displayName}
              </h2>
              <h2 className="text-lg text-white text-center">{user?.email}</h2>
            </div>
            <div className="flex justify-center items-center mt-5">
              <div className="dropdown dropdown-center">
                <div
                  tabIndex={0}
                  role="button "
                  className="btn btn-secondary m-1"
                >
                  Update Your Profilet
                </div>
                <div
                  tabIndex={0}
                  className="w-[300px] dropdown-content menu bg-base-100 rounded-box z-1 p-2 shadow-sm"
                >
                  <div className="card bg-base-100  max-w-sm shrink-0 shadow-2xl ">
                    <div className="card-body">
                      <h1 className="text-xl font-bold text-center">
                        Update Profile
                      </h1>
                      <form onSubmit={handleUpdate}>
                        <fieldset className="fieldset">
                          <label className="label">Name</label>
                          <input
                            type="text"
                            name="name"
                            className="input"
                            placeholder="enter your name"
                          />
                          <label className="label">PhotoURL</label>
                          <input
                            type="url"
                            name="photoURL"
                            className="input"
                            placeholder="PhotoURL"
                          />
                          <button className="btn btn-c btn-secondary font-bold mt-4">
                            Update Now
                          </button>
                        </fieldset>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
        <NavLink to='/auth/login'><button className="btn btn-secondary">please login your account</button></NavLink>
        )}
      </div>
    </div>
  );
};

export default UpdateProfile;
