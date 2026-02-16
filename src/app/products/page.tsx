"use client";

import React, { useEffect, useState } from "react";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";
import API from "@/axios/api";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import Loader from "@/components/Loader";
import { useDispatch } from "react-redux";
import {
  updatePromotions,
} from "@/redux/features/authSlice";
import ProductCard from "@/app/products/ProductCard";

const page = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const { toast } = useToast();
    const dispatch = useDispatch();
    const auth = useSelector((state: RootState) => state.auth);
    const state = useSelector((state: RootState) => state);
    const companySetting = useSelector(
      (state: RootState) => state.auth?.companySetting
    );
    const cart = useSelector((state: RootState) => state.cart);

      useEffect(() => {
        // if (auth?.user?.user_type == "corporate" || (cart?.items?.length || auth?.currentAddress)) {
          getProducts({
            add_type: auth.currentFlow === "home" ? 1: 2,
            area_id: auth.currentAddress?.area_id || auth.currentAddress?.add_area,
            customer_id: auth?.user?.user_id,
          });
        // }
      }, [auth.currentAddress]);

    const getProducts = async (data: any) => {
      console.log("Fetching products with data:", data, auth);
        const payload = {
          add_type: data.add_type ?? "",
          area_id: data?.area_id,
          customer_id: data?.user?.user_id ?? "",
        };
        setLoading(true);
        // Call the API and handle the response
        API.getProducts(payload)
          .then((response) => {
            console.log("Products data:", response.data);
            if (response.data.Code == 200) {
              setProducts(response.data.rows);
              dispatch(updatePromotions(response?.data?.promotions));
              toast({
                title: "Success!",
                description: "Products fetched successfully.",
                variant: "success",
                isOutline: true,
              });
            } else {
              setProducts([]);
              toast({
                title: "Info!",
                description: response.data?.Message || "No products found.",
                variant: "default",
                isOutline: true,
              });
              router.push("/");
            }
          })
          .catch((error) => {
            console.error("Error fetching products:", error);
            toast({
              title: "Error!",
              description: "Failed to fetch products.",
              variant: "error",
              isOutline: true,
            });
            // Set an empty array in case of an error to prevent the app from crashing
            setProducts([]);
          })
          .finally(() => {
            setLoading(false);
          });
      };


  return (
    <>
    {loading && <Loader loading={loading} />}
      {products.length > 1 || auth?.user?.user_type == "corporate" ? (
        <div className=" container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 my-10">
          {products?.map((item: any, index: number) => (
            <ProductCard
              key={index}
              product={item}
              showPrevPrice
              userType={auth?.user?.user_type}
              className="bg-white"
            />
          ))}
        </div>
      ) : (
        <div className="text-center h-screen align-middle mt-10">
          <span className="text-neutral-600 my-auto italic">
            No products are available.
          </span>
        </div>
      )}
    </>
  );
};

export default page;