import React from 'react';
import CategoryToys from '../CategoryToys/CategoryToys';
import { useLoaderData } from 'react-router';
import SuperClients from '../../component/SuperClients/SuperClients';
import ProductiveUsers1 from '../../component/ProductiveUsers/ProductiveUsers/ProductiveUsers1';
import CustomerReview from '../../component/CustomerReview/CustomerReview';
import CarouselPlugin from '../../component/Slider/Carousel/CarouselPlugin';

const HomePage = () => {
    const toysDataPromise = useLoaderData();
    return (
        <div>
            <div className=''>
                <CarouselPlugin/>
            </div>
            <CategoryToys toysDataPromise={toysDataPromise}/>
              <section>
                <SuperClients/>
               </section>

               <section>
                {/* <ProductiveUsers/> */}
                <ProductiveUsers1/>
               </section>
               <section>
                <CustomerReview/>
               </section>
              
        </div>
    );
};

export default HomePage;