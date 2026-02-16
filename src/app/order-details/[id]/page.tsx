"use client";
import React, { useState, useEffect } from "react";
import { IoMdHome } from "react-icons/io";
import { LiaMosqueSolid } from "react-icons/lia";
import API from "@/axios/api";
import Loader from "@/components/Loader";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";
import { formatDateTime } from "@/utils/utils";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/rootReducer";
import { useToast } from "@/hooks/use-toast";
import SaudiRiyal from "@/assets/Saudi_Riyal.svg";

const OrderDetails = ({ params }: any) => {
  const { id } = params;
  const [active, setActive] = useState("home");
  const [loading, setLoading] = useState(true);
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [orderLog, setOrderLog] = useState<any>(null);

  const { toast } = useToast();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    setActive(auth?.currentFlow || "home");
    fetchOrderDetails();
    fetchOrderLog();
  }, []);

  const fetchOrderDetails = async () => {
    setLoading(true);
    try {
      const response = await API.getOrderDetails({
        client_id: auth?.user?.user_id,
        ord_id: id,
        user_id: auth?.user?.user_id,
      });
      if (response?.data?.Code == 200) {
        console.log("response getOrderDetails", response.data);
        setOrderDetails(response.data);
        toast({
          title: "Success!",
          description: response.data?.Message || "Data loaded successfully.",
          variant: "success",
          isOutline: true,
        });
      } else {
        toast({
          title: "Info!",
          description: response.data?.Message || "Unable to laod data.",
          variant: "destructive",
          isOutline: true,
        });
      }
    } catch (err) {
      console.error("Error fetching order detail", err);
      toast({
        title: "Error!",
        description: "Error while fetching order detail.",
        variant: "destructive",
        isOutline: true,
      });
      setOrderDetails(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderLog = async () => {
    try {
      const res = await API.getOrderLogs({
        client_id: auth?.user?.user_id,
        ord_id: id,
      });
      console.log("response getOrderLogs", res.data);
      setOrderLog(res.data);
    } catch (err) {
      console.error("Error fetching getOrderLogs:", err);
      setOrderLog(null);
    }
  };

  if (loading) return <Loader loading={loading} />;

  return (
    <div className="space-y-10 mb-10">
      {orderDetails !== null ? (
        <>
          {/* Top Toggle Buttons */}
          {/* <div className="flex justify-center items-center pt-1">
            <div className="flex bg-white dark:bg-neutral-400 px-8 py-2 rounded-xl border-gray border-2 shadow">
              <button
                onClick={() => setActive("home")}
                className={`px-6 py-2 rounded-md font-medium transition flex ${
                  active === "home"
                    ? "bg-secondary text-white"
                    : "bg-white text-black"
                }`}
              >
                <IoMdHome size={20} />
                Home
              </button>
              <button
                onClick={() => setActive("mosque")}
                className={`px-6 py-2 rounded-md font-medium gap-1 flex transition ${
                  active === "mosque"
                    ? "bg-secondary text-white"
                    : "bg-white text-black"
                }`}
              >
                <LiaMosqueSolid size={20} />
                Mosque
              </button>
            </div>
          </div> */}

          {/* Order Details Section */}
          <div className="bg-white shadow-xl mt-10 max-w-[1200px] mx-auto p-5">
            <div className="flex items-center justify-center relative">
              {/* Back Arrow Link */}
              <Link
                href="/profile/orders"
                className="absolute left-0 top-1/2 transform -translate-y-1/2 text-secondary"
              >
                <FaArrowLeft size={18} />
              </Link>

              <h2 className="text-center text-secondary text-2xl ">
                Order Details
              </h2>
            </div>
            <div className="flex items-center justify-between m-5">
              <div className="space-y-1">
                <p className="text-secondary text-xl font-bold">Bill To</p>
                <p className="text-md">{auth?.user?.first_name}</p>
                <div className="flex gap-2">
                  <p className="text-secondary font-semibold text-md ">
                    Mobile:
                  </p>
                  <p>{auth?.user?.mobile}</p>
                </div>
                <div className="flex gap-2">
                  <p className="text-secondary font-semibold">Order ID:</p>
                  <p>{orderDetails?.order?.ord_id}</p>
                </div>
                <div className="flex gap-2">
                  <p className="text-secondary font-semibold text-md ">
                    Payment Method:
                  </p>
                  <p>{orderDetails?.order?.payment_type_en}</p>
                </div>
                <div className="flex gap-2">
                  <p className="text-secondary font-semibold text-md ">
                    Order Status
                  </p>
                  <p>{orderDetails?.order?.order_status_en}</p>
                </div>
              </div>

              {/* Right side */}
              <div className="text-right">
                <p className="text-secondary text-xl font-bold">
                  Delivery Address
                </p>
                <p>Berain Customer</p>
                <p>{orderDetails?.order?.address}</p>
              </div>
            </div>
          </div>

          {/* Your Order Section */}
          <div className="bg-white shadow-xl mt-10 max-w-[1200px] mx-auto p-5">
            <p className="text-secondary text-xl font-bold text-center mb-4">
              Your Order
            </p>
            <div className="grid grid-cols-[2fr_1fr_1fr] text-center font-semibold px-10 py-2">
              <p className="text-left text-secondary">Item</p>
              <p className="text-secondary">Quantity</p>
              <p className="text-right text-secondary">Total</p>
            </div>
            {orderDetails?.order?.order_detail?.map(
              (series: any, index: any) => (
                <div
                  key={index}
                  className="grid grid-cols-[2fr_1fr_1fr] text-center font-semibold px-10 py-2"
                >
                  <div className="flex items-center gap-5">
                    <img
                      src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${series.dish_image}`}
                      alt={`${series.dish_image}`}
                      className="w-[40px] h-[30px] object-cover object-bottom"
                    />
                    <p className="text-left">
                      {series?.dish_detail_en || "--"}
                    </p>
                  </div>

                  <div>
                    <p className="">
                      {series?.dish_price} X {series?.ord_count}
                    </p>
                  </div>
                  <div className="">
                    <p className="text-right">
                      <img
                        src={SaudiRiyal.src || SaudiRiyal}
                        alt="Saudi Riyal"
                        className="inline-block w-3 h-3 align-middle"
                      />{" "}
                      {series?.total_price || "--"}
                    </p>
                  </div>
                </div>
              )
            )}
            <hr className="border-t border-gray-300 w-full mt-5" />

            <div className="grid grid-cols-[auto_auto] gap-x-10 mt-5 px-10 w-fit">
              <p className="text-secondary font-semibold mb-2">
                Total without VAT
              </p>
              <p className="font-semibold">
                <img
                  src={SaudiRiyal.src || SaudiRiyal}
                  alt="Saudi Riyal"
                  className="inline-block w-3 h-3 align-middle"
                />{" "}
                {orderDetails?.order?.price_without_vat}
              </p>

              <p className="text-secondary font-semibold mb-2">VAT 15%</p>
              <p className="font-semibold">
                <img
                  src={SaudiRiyal.src || SaudiRiyal}
                  alt="Saudi Riyal"
                  className="inline-block w-3 h-3 align-middle"
                />{" "}
                {orderDetails?.order?.amount_vat}
              </p>

              <p className="text-secondary font-semibold mb-2">Total</p>
              <p className="font-semibold">
                <img
                  src={SaudiRiyal.src || SaudiRiyal}
                  alt="Saudi Riyal"
                  className="inline-block w-3 h-3 align-middle"
                />{" "}
                {orderDetails?.order?.ord_total_price}
              </p>

              {orderDetails?.order?.wallet_amount > 0 && (
                <>
                  <p className="text-secondary font-semibold mb-2">
                    Wallet Amount
                  </p>
                  <p className="font-semibold">
                    <img
                      src={SaudiRiyal.src || SaudiRiyal}
                      alt="Saudi Riyal"
                      className="inline-block w-3 h-3 align-middle"
                    />{" "}
                    {orderDetails?.order?.wallet_amount}
                  </p>
                </>
              )}

              <p className="text-secondary font-semibold mb-2">Grand Total</p>
              <p className="font-semibold">
                <img
                  src={SaudiRiyal.src || SaudiRiyal}
                  alt="Saudi Riyal"
                  className="inline-block w-3 h-3 align-middle"
                />{" "}
                {orderDetails?.order?.payable_amount}
              </p>
            </div>
          </div>

          {/* Logs Section */}
          <div className="bg-white shadow-xl mt-10 max-w-[1200px] mx-auto p-5 rounded-lg ">
            <p className="text-center text-xl font-bold text-secondary">Log</p>
            {orderLog?.order_logs?.map((log: any, index: number) => (
              <div
                key={index}
                className="border border-secondary dark:border-white border-1 rounded-lg m-5 "
              >
                <div className="flex items-center justify-between p-5">
                  <div className="flex-col ">
                    <p className="font-semibold text-secondary">Order Status</p>
                    <p className="mt-5">{log?.order_status_title.en}</p>
                  </div>
                  <div className="flex-col ">
                    <p className="font-semibold text-secondary">source</p>
                    <p className="mt-5">{log?.order_source_name}</p>
                  </div>
                  <div className="flex-col">
                    <p className="text-secondary font-semibold">Created at</p>
                    <p className="mt-5">{formatDateTime(log?.created_at)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-white shadow-xl mt-10 max-w-[1200px] mx-auto p-5">
          <div className="flex items-center justify-center relative">
            {/* Back Arrow Link */}
            <Link
              href="/profile/orders"
              className="absolute left-0 top-1/2 transform -translate-y-1/2 text-secondary"
            >
              <FaArrowLeft size={18} />
            </Link>

            <h2 className="text-center text-secondary text-2xl ">
              Order Details
            </h2>
          </div>
          <div className="flex items-center justify-center">
            <p className="text-center mt-10 text-neutral-500">
              No Order Details Found
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;
