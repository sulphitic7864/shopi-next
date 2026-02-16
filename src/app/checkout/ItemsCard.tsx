"use client";

import React, { useState, useMemo, useEffect } from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { BiX } from "react-icons/bi";
import { FaCheck } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/rootReducer";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "@/redux/features/cartSlice";
import { FaGift } from "react-icons/fa";
import SaudiRiyal from "@/assets/Saudi_Riyal.svg";

const ItemsCard = (item: any) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempQty, setTempQty] = useState(item?.quantity || 0);

  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);
  const promotions = useSelector((state: RootState) => state.auth.promotions);

  // 🔥 Sync with Redux updates (main fix)
  useEffect(() => {
    setTempQty(item?.quantity || 0);
  }, [item.quantity]);

  const promotionInfo: any = useMemo(() => {
    if (!promotions || !Array.isArray(promotions))
      return { show: false, addOn: 0 };

    for (const promo of promotions) {
      if (promo.promotion_type !== "product") continue;
      if (!promo.product_id?.map(Number).includes(Number(item.id)))
        return false;

      // First priority: Check range_limit
      if (promo.range_limit && promo.range_limit.length > 0) {
        for (const range of promo.range_limit) {
          const min = Number(range.min ?? 0);
          const max = Number(range.max ?? Infinity);
          if (tempQty >= min && tempQty <= max) {
            return { show: true, addOn: Number(range.add_on ?? 0) };
          } else {
            return { show: false, addOn: 0 };
          }
        }
      }

      // Fallback: Check main min_quantity
      if (tempQty >= Number(promo.min_quantity ?? 0)) {
        return { show: true, addOn: Number(promo.add_on ?? 0) };
      } else {
        return { show: false, addOn: 0 };
      }
    }

    return { show: false, addOn: 0 };
  }, [promotions, item.id, tempQty]);

  const handleSave = () => {
    if (tempQty > (item?.quantity || 0)) {
      const diff = tempQty - (item?.quantity || 0);
      for (let i = 0; i < diff; i++) {
        dispatch(increaseQuantity(item.id));
      }
    } else if (tempQty < (item?.quantity || 0)) {
      const diff = (item?.quantity || 0) - tempQty;
      for (let i = 0; i < diff; i++) {
        dispatch(decreaseQuantity(item.id));
      }
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempQty(item?.quantity || 0); // revert back
    setIsEditing(false);
  };

  return (
    <div key={item?.id} className="flex p-5 ">
      {/* Product Image */}
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
        <img
          src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${item.img}`}
          alt={item?.name_en || "Product image"}
          className="h-full w-full object-contain object-center"
        />
      </div>

      {/* Details */}
      <div className="ml-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex justify-between">
            <span className="my-1 font-medium text-md text-black">
              {item?.name_en}
            </span>
            {auth.user?.hide_price == 0 ? (
              <span className="font-bold text-primary md:text-lg">
                <img
                  src={SaudiRiyal.src || SaudiRiyal}
                  alt="Saudi Riyal"
                  className="inline-block w-3 h-3 align-middle"
                  style={{
                    filter:
                      "invert(14%) sepia(40%) saturate(2362%) hue-rotate(274deg) brightness(90%) contrast(97%)",
                  }}
                />{" "}
                {item?.price_vat}
              </span>
            ) : (
              ""
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex w-full items-end justify-between text-sm">
          <div className="flex gap-4 items-center">
            {/* Increment / Decrement (always visible but disabled if not editing) */}
            <div className="nc-NcInputNumber__content flex w-[104px] items-center justify-between sm:w-28">
              <button
                className={`flex h-8 w-8 items-center justify-center rounded border text-xl 
                  ${isEditing ? "border-neutral-300 hover:border-neutral-700" : "border-neutral-200 opacity-50 cursor-not-allowed"}`}
                type="button"
                disabled={!isEditing}
                onClick={() =>
                  setTempQty((prev: any) => (prev > 0 ? prev - 1 : 0))
                }
              >
                -
              </button>
              <span className="block flex-1 select-none text-center leading-none">
                {tempQty}
              </span>
              <button
                className={`flex h-8 w-8 items-center justify-center rounded border text-xl 
                  ${isEditing ? "border-neutral-300 hover:border-neutral-700" : "border-neutral-200 opacity-50 cursor-not-allowed"}`}
                type="button"
                disabled={!isEditing}
                onClick={() => setTempQty((prev: any) => prev + 1)}
              >
                +
              </button>
            </div>

            {/* Save / Cancel OR Edit */}
            {isEditing ? (
              <div className="flex items-center gap-2">
                <FaCheck
                  size={20}
                  className="cursor-pointer hover:text-primary"
                  onClick={handleSave}
                />
                <BiX
                  size={25}
                  className="cursor-pointer hover:text-primary"
                  onClick={handleCancel}
                />
              </div>
            ) : (
              <FaEdit
                size={20}
                className="cursor-pointer hover:text-primary my-auto"
                onClick={() => setIsEditing(true)}
              />
            )}
            {promotionInfo.show && (
              <span className="flex gap-1 text-primary">
                <FaGift size={19} />x {promotionInfo?.addOn}
              </span>
            )}
          </div>

          {/* Delete */}
          <AiOutlineDelete
            className="text-2xl hover:text-red-500 cursor-pointer"
            onClick={() => dispatch(removeFromCart(item.id))}
          />
        </div>
      </div>
    </div>
  );
};

export default ItemsCard;
