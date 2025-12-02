import React from 'react';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import { Outlet, useNavigation } from 'react-router';
import Slider from '../component/Slider/Slider';
import CategoryToys from '../pages/CategoryToys/CategoryToys';
import Loading from '../pages/Loading/Loading';
import SuperClients from '../component/SuperClients/SuperClients';
import CarouselPlugin from '../component/Slider/Carousel/CarouselPlugin';
import ProductiveUsers1 from '../component/ProductiveUsers/ProductiveUsers/ProductiveUsers1';
import CustomerReview from '../component/CustomerReview/CustomerReview';


const Home = () => {

    const state =useNavigation();
    // console.log(state);
    return (
        <div>
            <div className=' sticky top-0 z-10'>
                <Navbar/>
            </div>
            <main>
                <section className=''>
                    <CarouselPlugin/>
                </section>
               <section className=''>
                <h1 className='text-3xl font-bold my-10 text-center'>Popular Toys</h1>
                
                 {state == "loading"?<Loading/>:<Outlet>

                 </Outlet>}
               </section>
              
               
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    );
};

export default Home;