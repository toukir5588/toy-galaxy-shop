import React, { useContext } from 'react';
import { Link, Navigate, NavLink, useNavigate } from 'react-router';
import logoImg from '../../assets/logoo.png'
import userImg from '../../assets/user1.png'
import { AuthContext } from '../../Provider/AuthProvider';
import { toast } from 'react-toastify';


const Navbar = () => {
  const navigate = useNavigate();
  const {user,logOut,setUser} = useContext(AuthContext);
  // console.log(user);


  const handleLogout = ()=>{
    logOut()
        .then(() => {
            
            setUser(null)
            toast.success("your logOut is success");
            navigate('/auth/login')
            // console.log(user);
          })
          .catch((error) => {
            // const errorCode = error.code;
            const errorMessage = error.message;
            toast.error(errorMessage);
            // ..
          });
  // console.log("logout");
  }

  // console.log(user);
    const link = <>
      <li><NavLink to='/'>Home</NavLink></li>
      <li><NavLink to='/all-items'>All Items</NavLink></li>
      <li><NavLink to='/about-us'>About us</NavLink></li>
      <li><NavLink to='/my-profile'>My Profile</NavLink></li>
      {
        user? <li><NavLink to='/my-order'>My Orders</NavLink></li>:""
      }
    </>
    return (
        <div className='bg-pink-500 shadow-sm '>
            <div className="navbar w-11/12 mx-auto text-white text-lg font-semibold">
  <div className="navbar-start">
    <div className="dropdown ">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul 
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-pink-500 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {link}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl"><img className=' w-[120px] ' src={logoImg} alt="" /></a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
        {link}
    </ul>
  </div>
  <div className="navbar-end">
    {/* <Link to='/auth/login' className="btn">Login</Link> */}
 {
    user?    <div className="dropdown dropdown-hover">
  <div tabIndex={0} role="button" className=" m-1">
    {/* {
      user.photoURL?<img className='w-[50px] rounded-full' src={user.photoURL} alt="" />:<img className='w-[50px] rounded-full' src={userImg} alt="" />
    } */}
    <img className='w-[50px] rounded-full' src={user?.photoURL || userImg} alt="profile image" />
  </div>
  <div tabIndex="-1" className="dropdown-content  bg-black rounded-box w-[300px] absolute right-1.5 z-1  p-2 shadow-sm">
    <h2 className='text-2xl text-white text-center'>{user?.displayName}</h2>
    <h2 className='text-lg text-white text-center'>{user?.email}</h2>
    <Link to="/login" onClick={handleLogout} className="btn btn-secondary w-full mt-5">Logout</Link>
  </div>
</div>
:  <Link to='/login' className="btn">Login</Link>
 }
  </div>
</div>
        </div>
    );
};

export default Navbar;