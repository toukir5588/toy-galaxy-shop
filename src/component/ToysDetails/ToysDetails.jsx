import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Navbar from "../Navbar/Navbar";
import DetailsCard from "../DetailsCard/DetailsCard";
import Footer from "../Footer/Footer";

const ToysDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [toyData, setToyData] = useState({});
  useEffect(() => {
    const toyDetails = data.find((singleToy) => singleToy.toyId == id);
    setToyData(toyDetails);
  }, [data, id]);
  // console.log(toyData);
  return (
    <div className="bg-gray-200">

      <main className=" my-10 ">
        <DetailsCard toyData={toyData} />
      </main>
     
    </div>
  );
};

export default ToysDetails;
