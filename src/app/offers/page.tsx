"use client";
import React, { useState, useEffect } from "react";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

type Promotion = {
  promotion_id: number;
  is_offer: number;
  image_mobile_en: string;
};
const OfferByLocation = () => {
  const [userPromotion, setUserPromotion] = useState<Promotion[]>([]);
  const auth = useSelector((state: RootState) => state.auth);

  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (auth?.user !== null) {
      if (auth?.promotions) {
        console.log("getProducts called from useEffect", auth);
        setUserPromotion(auth?.promotions);
      }
    } else {
      toast({
        title: "Error!",
        description: "User is not authenticated.",
        variant: "error",
      });
      router.push("/");
    }
  }, []);

  return (
    <>
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 ">
        {userPromotion.length ? (
          userPromotion.map(
            (promo, index) =>
              promo.is_offer === 0 && (
                <div key={index} className="w-full">
                  <img
                    src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${promo.image_mobile_en}`}
                    alt={`Promotion ${promo.promotion_id}`}
                    className="w-full h-60 object-cover"
                  />
                </div>
              )
          )
        ) : (
          <div className="text-center w-[100vw] align-middle mt-10">
            <span className="text-neutral-600 my-auto italic">
              No promotions are available.
            </span>
          </div>
        )}
      </div>
    </>
  );
};

export default OfferByLocation;
