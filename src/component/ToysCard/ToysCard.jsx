import React from 'react';
import { Link } from 'react-router';

const ToysCard = ({toy}) => {
    return (
        <div className=''>
            <div className='text-gray-300 border p-4 rounded-lg shadow-lg '>
                <div className='w-full h-[270px] bg-gray-100 rounded-2xl'>
                    <img className='mx-auto w-[300px] h-full rounded-3xl ' src={toy.pictureURL} alt="" />
                </div>
                 <h2 className='text-black font-bold text-center my-5'>{toy.toyName}</h2>
               <div className='my-3 flex justify-between text-black font-semibold px-7'>
                <p>Price: {toy.price}</p>
                <p>Rating: {toy.rating}</p>
               </div>
               <Link to={`/toy-details/${toy.toyId}`} className='btn btn-secondary w-full '>View More</Link>
            </div>
            
        </div>
    );
};

export default ToysCard;