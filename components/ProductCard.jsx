"use client";

import { useState } from "react";
import Image from "next/image";
import { useDarkMode } from "@/app/DarkModeContext";

const ProductCard = ({ product }) => {
  const [toggleText, setToggleText] = useState(false);
  const { isDarkMode } = useDarkMode();

  return (
    <div className={`py-6 sm:py-8 group transition-all duration-300 flex flex-col ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>
      <div className="overflow-hidden rounded-lg flex-shrink-0">
        <Image
          src={product.img}
          alt="product_image"
          width={480}
          height={360}
          loading="lazy"
          className="duration-500 hover:scale-110 transition-transform w-full h-auto"
        />
      </div>
      <h2 className={`text-2xl sm:text-3xl py-3 sm:py-4 px-2 font-semibold group-hover:text-[#db7858] transition-colors duration-300 flex-shrink-0 ${isDarkMode ? 'text-[#e0e0e0]' : ''}`}>{product.title}</h2>
      <div className="flex-grow overflow-hidden">
        <p className={`text-xs sm:text-sm max-w-md px-2 leading-relaxed transition-colors duration-300 ${isDarkMode ? 'text-[#b0b0b0]' : 'text-[#606060]'}`}>
          {product.description.substring(1, toggleText ? 500 : 90)}
          {toggleText ? <></> : <span>...</span>}
        </p>
      </div>
      <button
        style={{ cursor: 'pointer' }}
        className={`mx-2 my-3 sm:my-4 border-b-[3px] text-red-400 border-red-400 hover:text-[#db7858] hover:border-[#db7858] transition-all duration-300 pb-1 font-medium text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-400 rounded select-none flex-shrink-0 ${isDarkMode ? 'hover:text-[#db7858]' : ''}`}
        onClick={() => setToggleText(!toggleText)}
      >
        {toggleText ? "Read Less" : "Read More"}
      </button>
    </div>
  );
};
export default ProductCard;
