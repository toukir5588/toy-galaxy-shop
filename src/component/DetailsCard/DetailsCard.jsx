import React, { useState } from "react";
import {
  FaStar,
  FaShippingFast,
  FaTag,
  FaPalette,
  FaShoppingCart,
} from "react-icons/fa";


const DetailsCard = ({ toyData }) => {
  if (!toyData) {
    return (
      <div className="text-center py-20 text-xl font-semibold text-gray-700">
        Loading Toy Details...
      </div>
    );
  }

  // Destructuring
  const {
    toyName,
    subCategory,
    price,
    discountPrice,
    availableQuantity,
    description,
    pictureURL,
    rating,
    reviewsCount,
    ageRange,
    material,
    shippingInfo,
    tag,
  } = toyData;

  // === DATA HANDLING AND STATE ===
  
  // Price conversion (Safe handling for pricing calculation)
  const originalPrice = parseFloat(price) || 0;
  const salePrice = parseFloat(discountPrice) || 0;
  
  // Calculate discount percentage safely
  const discountPercentage = 
    originalPrice > salePrice && originalPrice > 0 
      ? Math.round(((originalPrice - salePrice) / originalPrice) * 100)
      : 0;
  
  // colors array handling (using hex codes)
  const colors = toyData.colors || [];
  
  // Color Selection State: Default to the first color in the list
  const [selectedColor, setSelectedColor] = useState(colors[0] || null); 
  
  // ===============================

  // Function to render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullRating = Math.floor(rating || 0);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i < fullRating ? "text-yellow-400" : "text-gray-300"}
        />
      );
    }
    return <div className="flex space-x-0.5">{stars}</div>;
  };

  const isAvailable = availableQuantity > 0;
  const isLowStock = availableQuantity > 0 && availableQuantity <= 20;

  return (
    <div className="min-h-screen p-4 md:p-10 lg:p-16 bg-gray-100">
      <title>{toyName} | Toy Galaxy</title>

      <div className="bg-white shadow-2xl rounded-xl flex flex-col lg:flex-row gap-8 p-3 md:p-8 lg:p-10">
        
        {/* === Left Side: Image and Key Info (w-full on mobile, w-1/2 on large) === */}
        <div className="lg:w-1/2 p-2 flex flex-col items-center">
          <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg bg-white rounded-2xl overflow-hidden shadow-xl p-4 sm:p-6 lg:p-8 border border-gray-200">
            <img
              className="w-full h-auto object-contain rounded-lg transition-transform duration-500 hover:scale-[1.03]"
              src={pictureURL}
              alt={toyName}
            />
          </div>

          {/* Key Details - Age, Material, Shipping */}
          <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg mt-6 p-4 sm:p-6 bg-pink-50 rounded-lg border-l-4 border-pink-400 shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-pink-700 mb-3">
              Product Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 sm:gap-y-3 text-sm sm:text-base"> {/* Small screen: 1 column, Medium/Large: 2 columns */}
              <p className="flex items-center text-gray-700">
                <FaTag className="mr-2 text-pink-500" />
                **Category:**{" "}
                <span className="font-medium ml-1">{subCategory}</span>
              </p>
              <p className="flex items-center text-gray-700">
                <span className="font-bold mr-1">Ages:</span> {ageRange}
              </p>
              <p className="flex items-center text-gray-700">
                <span className="font-bold mr-1">Material:</span> {material}
              </p>
              <p
                className={`flex items-center ${
                  shippingInfo?.toLowerCase().includes("free")
                    ? "text-green-600"
                    : "text-gray-700"
                } font-medium`}
              >
                <FaShippingFast className="mr-2" />
                {shippingInfo}
              </p>
            </div>
          </div>
        </div>

        {/* === Right Side: Product Details & Action (w-full on mobile, w-1/2 on large) === */}
        <div className="lg:w-1/2 p-2">
          {/* Header & Rating */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-1"> {/* Font sizes adjusted */}
            {toyName}
          </h1>
          <h2 className="text-lg sm:text-xl font-medium text-pink-600 mb-4">
            {subCategory}
          </h2>

          <div className="flex items-center mb-6">
            {renderStars(rating)}
            <span className="ml-2 text-gray-600 text-xs sm:text-sm font-medium">
              ({(rating || 0).toFixed(1)} / 5) - {reviewsCount} Reviews
            </span>
          </div>

          <hr className="mb-6" />

          {/* Pricing */}
          <div className="flex items-baseline space-x-3 sm:space-x-4 mb-6"> {/* Spacing adjusted */}
            <span className="text-4xl sm:text-5xl font-bold text-red-600"> {/* Font sizes adjusted */}
              ${salePrice.toFixed(2)}
            </span>
            {/* Show original price only if a discount exists */}
            {discountPercentage > 0 && (
              <>
                <span className="text-xl sm:text-2xl text-gray-500 line-through">
                  ${originalPrice.toFixed(2)}
                </span>
                <span className="text-base sm:text-lg font-bold text-green-600">
                  ({discountPercentage}% Off)
                </span>
              </>
            )}
          </div>

          {/* Availability */}
          <h1 className="text-base sm:text-lg mb-6 font-semibold">
            Availability:{" "}
            <span
              className={
                isAvailable
                  ? isLowStock
                    ? "text-orange-500"
                    : "text-green-600"
                  : "text-red-500"
              }
            >
              {isAvailable
                ? `${availableQuantity} left in stock`
                : "Out of Stock"}
            </span>
            {isLowStock && (
              <span className="text-xs sm:text-sm text-gray-500 ml-2"> (Order soon!)</span>
            )}
          </h1>

          {/* Colors Selection - Uses Hex Codes and State */}
          {colors.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 flex items-center">
                <FaPalette className="mr-2 text-pink-500" />
                Choose Color:
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {colors.map((color, index) => {
                  const isActive = color === selectedColor;
                  
                  return (
                    <div
                      key={index}
                      onClick={() => setSelectedColor(color)} 
                      style={{ backgroundColor: color }}
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full shadow-md cursor-pointer transition duration-150 border-2 border-gray-300
                                   ${isActive ? 'ring-4 ring-offset-2 ring-pink-500' : 'hover:ring-2 hover:ring-pink-300'}`}
                      title={color}
                    ></div>
                  );
                })}
              </div>
           
            </div>
          )}
          
          {/* Action Buttons (Simplified - Only Add to Cart) */}
          <div className="mt-8 mb-4 sm:mb-10 border-t  pt-4 sm:pt-6">
            {isAvailable ? (
              <button className="w-full flex items-center justify-center bg-pink-600 text-white text-base sm:text-lg font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-pink-700 transition duration-200">
                <FaShoppingCart className="mr-3" /> Add to Cart
              </button>
            ) : (
              <button
                disabled
                className="w-full bg-gray-400 text-white text-base sm:text-lg font-bold py-3 rounded-lg cursor-not-allowed"
              >
                Out of Stock
              </button>
            )}
          </div>

          {/* Description - Full display ensured */}
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mt-6 sm:mt-8 mb-3 sm:mb-4 border-b pb-2">
            Product Description:
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed p-4 bg-pink-50 rounded-lg">
            {description}
          </p>

          {/* Tags */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              {tag?.map((t, index) => (
                <span
                  key={index}
                  className="bg-pink-500 text-white text-xs font-semibold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full uppercase tracking-wider shadow-sm hover:bg-pink-600 cursor-default"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default DetailsCard;