import React from 'react';
import Navbar from '../../component/Navbar/Navbar';
import Footer from '../../component/Footer/Footer';
import UpdateProfile from './UpdateProfile';


const MyProfile = () => {
    return (
        <div>
            <title>my-profile</title>
           <header>
            <Navbar/>
           </header>
           <section className='my-20  h-screen'>
        <UpdateProfile/>

           </section>
           <footer>
            <Footer/>
           </footer>
        </div>
    );
};

export default MyProfile;