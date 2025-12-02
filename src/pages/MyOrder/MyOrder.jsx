import React from 'react';
import Navbar from '../../component/Navbar/Navbar';
import Footer from '../../component/Footer/Footer';

const MyOrder = () => {
    return (
        <div>
            <title>my-order</title>
            <header>
                <Navbar></Navbar>
            </header>
            <section className=' h-screen'>
                <h1>my order</h1>
            </section>
            <footer className=''>
                <Footer/>
            </footer>
        </div>
    );
};

export default MyOrder;