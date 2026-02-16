"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/redux/features/cartSlice";
import type { FC } from "react";
import React, { useRef, useState, useEffect } from "react";
import SaudiRiyal from "@/assets/Saudi_Riyal.svg";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

interface ProductCardProps {
  product: any;
  className?: string;
  showPrevPrice?: boolean;
  price?: Number;
  previousPrice?: Number;
  userType?: string;
  name_en?: string;
  coverImage?: string;
  img?: string;
}

const ProductCard: FC<ProductCardProps> = ({
  product,
  className,
  showPrevPrice,
  userType,
}) => {
  const dispatch = useDispatch();
  const cartItem = useSelector((state: RootState) =>
    state.cart?.items.find((i: any) => i.id === product?.id)
  );
  const quantity = cartItem?.quantity || 0;

  const imageRef = useRef<HTMLImageElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const image = imageRef.current;
    if (!image) return;

    const { left, top, width, height } = image.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    image.style.transformOrigin = `${x}% ${y}%`;
  };

  const handleMouseLeave = () => {
    const image = imageRef.current;
    if (image) {
      image.style.transformOrigin = "center center";
    }
  };

  // Split the name_en string to get the name and category
  const parts = product?.name_en?.split("(");
  const productName = parts && parts[0] ? parts[0].trim() : "";
  const productCategory = parts && parts[1] ? `(${parts[1].trim()}` : "";

  return (
    <div
      className={`flex flex-col bg-[hsl(var(--background))] relative rounded-2xl p-3 border border-gray shadow-md ${className}`}
    >
      {/* Zoomable image container */}
      <div
        className="overflow-hidden rounded-2xl w-full h-[300px] lg:h-[350px] 2xl:h-[375px] relative group hover:cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          ref={imageRef}
          src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${product?.img}`}
          alt={`${product?.img}`}
          className="transition-transform duration-300 ease-in-out group-hover:scale-[2.5] w-full h-full object-contain object-bottom"
        />
      </div>
      <div className="my-3">
        <div className="flex items-center justify-self-end pb-2">
          {userType !== "corporate" ? (
            <span
              className="
              bg-primary text-white dark:bg-gray-700 dark:text-gray-300
              px-4 py-1 rounded-full text-sm font-medium
              whitespace-nowrap mx-auto
            "
            >
              <img
                src={SaudiRiyal.src || SaudiRiyal}
                alt="Saudi Riyal"
                className="inline-block w-3 h-3 align-middle"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
                }}
              />{" "}
              {Number(product?.price_vat).toFixed(2)}
            </span>
          ) : (
            ""
          )}
        </div>
        <div className="flex items-center justify-between w-100">
          <h3 className="font-semibold text-secondary">
            {/* Use the new productName and productCategory variables here */}
            {productName}
            <span className="text-neutral-500 ml-1 text-sm">
              {productCategory}
            </span>
          </h3>
          {/* {userType !== "corporate" ? (
            <span
              className="
              bg-primary text-white dark:bg-gray-700 dark:text-gray-300
              px-3 py-1 rounded-full text-sm font-medium
              whitespace-nowrap mx-auto
            "
            >
              <img
                src={SaudiRiyal.src || SaudiRiyal}
                alt="Saudi Riyal"
                className="inline-block w-3 h-3 align-middle"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
                }}
                />{" "}
                {Number(product?.price_vat).toFixed(2)}
                </span>
                ) : (
                  ""
          )} */}
        </div>
      </div>

      {/* Quantity Counter with Icons */}
      <div className="flex items-end justify-center mt-auto py-3">
        <div className="flex items-center space-x-2 dark:border-gray-600 rounded-lg px-2 py-1">
          <button
            onClick={() => dispatch(decreaseQuantity(product?.id))}
            className="text-gray-600 rounded-lg dark:border text-2xl font-bold bg-[#e0f5f5] focus:outline-none hover:text-secondary transition-colors"
            aria-label="Decrease quantity"
          >
            <AiOutlineMinus className="m-1" />
          </button>
          <span className="text-base font-semibold text-secondary dark:text-black w-6 text-center">
            {quantity}
          </span>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="
              text-gray-600 rounded-lg bg-secondary text-white dark:border dark:border-white dark:text-gray-300 text-2xl font-bold
              focus:outline-none hover:text-white transition-colors
            "
            aria-label="Increase quantity"
          >
            <AiOutlinePlus className="m-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import type { FC } from "react";
// import React, { useRef, useState } from "react";
// import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

// import type { ProductType } from "@/data/types";

// import LikeButton from "../../components/LikeButton";

// interface ProductCardProps {
//   product: ProductType;
//   className?: string;
//   showPrevPrice?: boolean;
// }
// const ProductCard: FC<ProductCardProps> = ({
//   product,
//   className,
// }) => {
//   const [quantity, setQuantity] = useState(0);
//   const imageRef = useRef<HTMLImageElement | null>(null);

//   const handleDecreaseQuantity = () => {
//     setQuantity((prevQuantity) => Math.max(0, prevQuantity - 1));
//   };

//   const handleIncreaseQuantity = () => {
//     setQuantity((prevQuantity) => prevQuantity + 1);
//   };

//   const handleMouseMove = (e: React.MouseEvent) => {
//     const image = imageRef.current;
//     if (!image) return;

//     const { left, top, width, height } = image.getBoundingClientRect();
//     const x = ((e.clientX - left) / width) * 100;
//     const y = ((e.clientY - top) / height) * 100;

//     image.style.transformOrigin = `${x}% ${y}%`;
//   };

//   const handleMouseLeave = () => {
//     const image = imageRef.current;
//     if (image) {
//       image.style.transformOrigin = "center center";
//     }
//   };

//   return (
//     <div
//       className={`flex flex-col bg-[hsl(var(--background))] relative rounded-2xl p-3 border border-gray shadow-md ${className}`}
//     >
//       {/* Zoomable image container */}
//       <div
//         className="overflow-hidden rounded-2xl w-full h-[300px] lg:h-[350px] 2xl:h-[375px] relative group hover:cursor-zoom-in"
//         onMouseMove={handleMouseMove}
//         onMouseLeave={handleMouseLeave}
//       >
//           <Image
//             ref={imageRef}
//             src={product.coverImage}
//             alt={`${product.shoeName} cover photo`}
//             className="transition-transform duration-300 ease-in-out group-hover:scale-[2.5] w-full h-full object-cover object-bottom"
//           />
//       </div>
//       <div className="my-5">
//         <div className="flex items-center justify-between">
//           <h3 className="font-semibold text-secondary">
//             {product.shoeName}
//             <span className="text-neutral-500 ml-1 text-sm">
//               ({product.shoeCategory})
//             </span>
//           </h3>
//           <span
//             className="
//               bg-primary text-white dark:bg-gray-700 dark:text-gray-300
//               px-2 py-0.5 rounded-full text-md font-medium
//               whitespace-nowrap ml-2
//             "
//           >
//             ${product.previousPrice}
//           </span>
//         </div>
//       </div>

//       {/* Quantity Counter with Icons */}
//       <div className="flex items-end justify-center mt-auto py-3">
//         <div className="flex items-center space-x-2 dark:border-gray-600 rounded-lg px-2 py-1">
//           <button
//             onClick={handleDecreaseQuantity}
//             className="text-gray-600 rounded-lg dark:border text-2xl font-bold bg-[#e0f5f5] focus:outline-none hover:text-secondary transition-colors"
//             aria-label="Decrease quantity"
//           >
//             <AiOutlineMinus className="m-1" />
//           </button>
//           <span className="text-base font-semibold text-secondary dark:text-black w-6 text-center">
//             {quantity}
//           </span>
//           <button
//             onClick={handleIncreaseQuantity}
//             className="
//               text-gray-600 rounded-lg bg-secondary text-white dark:border dark:border-white dark:text-gray-300 text-2xl font-bold
//               focus:outline-none hover:text-white transition-colors
//             "
//             aria-label="Increase quantity"
//           >
//             <AiOutlinePlus className="m-1" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
