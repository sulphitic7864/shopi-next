// src/components/Checkout/RecommendedItemCard.tsx
import React from "react";
import Image from "next/image";
import type { ProductType } from "@/data/types"; // Assuming you have ProductType
import { AiOutlinePlus } from "react-icons/ai";
import SaudiRiyal from "@/assets/Saudi_Riyal.svg";

// Define props for the RecommendedItemCard
interface RecommendedItemCardProps {
  item: any;
  onAddItem?: (item: ProductType) => void; // Optional callback for when the add button is clicked
}

const RecommendedItemCard: React.FC<RecommendedItemCardProps> = ({
  item,
  onAddItem,
}) => {

  const handleAddClick = (item: any) => {
    if (onAddItem) {
      onAddItem(item);
    }
    // Optionally, add a toast notification here
    // import { useToast } from "@/hooks/use-toast";
    // const { toast } = useToast();
    // toast({
    //   title: "Item Added!",
    //   description: `${shoeCategory} added to cart.`,
    // });
  };

  return (
    <div
      key={item.id} // Assuming shoeName is unique, or use item.id if available
      className="flex border border-gray-200 rounded-xl shadow-sm bg-[hsl(var(--background))] min-w-[97%] md:min-w-[47%] mx-2 last:pe-2"
    >
      {/* Product Image */}
      <div className="relative h-28 w-28 overflow-hidden rounded-md m-2">
        <img
          src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${item.img}`}
          alt={item?.name_en || "Product image"}
          className="h-full w-full object-contain object-center"
        />
      </div>

      {/* Product Name/Category and Price */}
      <div className="flex flex-col flex-1 justify-start my-2">
        <span className="font-medium text-sm text-secondary">
          {item?.name_en} {/* Displaying shoeCategory as the main title */}
        </span>
        <span className="font-semibold bg-primary text-xs text-white w-fit rounded-2xl p-1 px-2 mb-3">
          <img
            src={SaudiRiyal.src || SaudiRiyal}
            alt="Saudi Riyal"
            className="inline-block w-3 h-3 align-middle"
            style={{ filter: "brightness(0) invert(1)" }} // Apply inline style
          />
          {item?.price_vat}
        </span>
        <span className="ms-auto me-2">
          <button
            type="button"
            onClick={()=>handleAddClick(item)}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-secondary text-white hover:bg-teal-600 focus:outline-none transition-colors duration-200"
            aria-label={`Add ${item?.name_en} to cart`}
          >
            <AiOutlinePlus size={24} />
          </button>
        </span>
      </div>

      {/* Add Button */}
      {/* <div className="flex justify-center mt-auto">
        
      </div> */}
    </div>
  );
};

export default RecommendedItemCard;
