import React from "react";
import { useLoaderData } from "react-router";
import ToysCard from "../../component/ToysCard/ToysCard";


const AllItems = () => {
  const data = useLoaderData();
  return (
    
    <div>
     
      <div className="">
        <h1>this is All items</h1>
      </div>
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 my-10'>
            {
                data.map(toy=>(
                
                    <ToysCard 
                    key={toy.toyId}
                    toy={toy}/>
                ))
            }
        </div>
      
    </div>
  );
};

export default AllItems;
