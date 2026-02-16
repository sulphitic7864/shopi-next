"use client";

import { Transition } from "@headlessui/react";
import React, { Fragment, useEffect, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { FaBagShopping } from "react-icons/fa6";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";
import ButtonCircle3 from "@/shared/Button/ButtonCircle3";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";
import { useDispatch } from "react-redux";
import { clearCart } from "@/redux/features/cartSlice";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import SaudiRiyal from "@/assets/Saudi_Riyal.svg";
import CartIcon from "@/assets/cart.png";
import CartIcon1 from "@/assets/cart1.png";

const CartSideBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [mounted, setMounted] = useState(false);

  const items = useSelector((state: RootState) => state.cart?.items);
  const auth = useSelector((state: RootState) => state.auth);
  const companySetting = useSelector(
    (state: RootState) => state.auth?.companySetting
  );

  const dispatch = useDispatch();
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Check if the user is on the product page and has items in the cart
    const isProductPage = pathname === "/products";
    if (isProductPage && items.length > 0) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [items]);

  // Calculate total quantity of all items in the cart
  const calculateTotalQuantity = () => {
    return items.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  // Calculate the total price of all items in the cart
  const calculateTotalPrice = () => {
    return items
      .reduce(
        (sum, item: any) =>
          sum + (item?.price_vat || item.currentPrice) * (item.quantity || 1),
        0
      )
      .toFixed(2);
  };

  const toggleMaximize = () => {
    setIsMaximized((prev) => !prev)
  };

  const renderProduct = (item: any) => {
    return (
      <div
        key={item.id}
        className="flex my-2 py-4 items-center border border-black"
      >
        <div className="ml-3 flex flex-1 flex-col justify-between">
          <h3 className="font-medium text-primary text-base leading-tight pr-2">
            {item.name_en}
          </h3>
          <hr className="border border-neutral-200 mr-3 my-1" />
          <span className="mt-0.5 font-semibold text-sm text-primary block">
            {`${item?.quantity} x `}
            {auth.user?.user_type !== "corporate" && (
              <>
                <img
                  src={SaudiRiyal.src || SaudiRiyal}
                  alt="Saudi Riyal"
                  className="inline-block w-3 h-3 align-middle"
                  style={{
                    filter:
                      "invert(14%) sepia(40%) saturate(2362%) hue-rotate(274deg) brightness(90%) contrast(97%)",
                  }}
                />
                {item?.price_vat}
              </>
            )}
          </span>
        </div>
      </div>
    );
  };

  const handleCheckout = () => {
    const minQty = parseInt(companySetting.min_qty, 10);
    const minQtyMosque = parseInt(companySetting.min_qty_mosque, 10);

    // 🔹 Navigate after clearing
    if (auth.user !== null) {
      if (
        auth.user?.user_type === "mosque" &&
        calculateTotalQuantity() < minQtyMosque
      ) {
        toast({
          title: "Minimum Quantity Not Met",
          description: `Minimum quantity for corporate users is ${minQtyMosque}.`,
          variant: "destructive",
        });
        return;
      }

      if (auth.user?.user_type == "home" && calculateTotalQuantity() < minQty) {
        toast({
          title: "Minimum Quantity Not Met",
          description: `Minimum quantity is ${minQty}.`,
          variant: "destructive",
        });
        return;
      }

      if (auth?.currentAddress == null) {
        toast({
          title: "Error",
          description: `Please choose address.`,
          variant: "destructive",
        });
        router.push("/");
        return;
      }
      router.push("/checkout");
      setIsVisible(false);
    } else {
      router.push("/login");
      setIsVisible(false);
    }
  };

  const handleCartClick = () => {
    const minQty = parseInt(companySetting.min_qty, 10);
    const minQtyMosque = parseInt(companySetting.min_qty_mosque, 10);

    // 🔹 Navigate after clearing
    if (auth.user !== null) {
      if (
        auth.user?.user_type === "mosque" &&
        calculateTotalQuantity() < minQtyMosque
      ) {
        toast({
          title: "Minimum Quantity Not Met",
          description: `Minimum quantity for corporate users is ${minQtyMosque}.`,
          variant: "destructive",
        });
        return;
      }

      if (auth.user?.user_type == "home" && calculateTotalQuantity() < minQty) {
        toast({
          title: "Minimum Quantity Not Met",
          description: `Minimum quantity is ${minQty}.`,
          variant: "destructive",
        });
        return;
      }

      if (auth?.currentAddress == null) {
        toast({
          title: "Error",
          description: `Please choose address.`,
          variant: "destructive",
        });
        router.push("/");
        return;
      }
      router.push("/checkout");
      setIsVisible(false);
    } else {
      router.push("/login");
      setIsVisible(false);
    }
  };

  const handleClear = () => {
    console.log("handleClear");
    dispatch(clearCart());
    // 🔹 Navigate after clearing
    if (auth.user?.user_type == "corporate") {
      router.push("/products");
    } else {
      router.push("/products");
    }
  };

  return (
    <>
      {/* Toggle Cart Button */}
      <button
        type="button"
        onClick={() => handleCartClick()}
        className="mx-5 px-3 flex items-center gap-2 rounded-full text-gray p-2 bg-primary focus:outline-none"
      >
        <img
          src={CartIcon.src}
          alt="CartIcon"
          className="inline-block w-5 h-5 align-middle"
        />
        {mounted && items?.length > 0 && (
          <span className="hidden text-xs font-bold bg-gradient-to-r from-[#f04438] to-[#f04438] text-gray px-[6px] border border-white rounded-full lg:block">
            {calculateTotalQuantity() || 0}
          </span>
        )}
      </button>

      {/* Sidebar Drawer */}
      {items?.length > 0 && (
        <Transition
          as={Fragment}
          show={isVisible}
          enter="transform transition duration-500"
          enterFrom="translate-x-full"
          enterTo="translate-x-0"
          leave="transform transition duration-500"
          leaveFrom="translate-x-0"
          leaveTo="translate-x-full transition duration-500"
        >
          <div
            className={`
            fixed bottom-2 right-5 max-h-[70vh] md:right-5 transition duration-500
            w-full max-w-sm md:max-w-md lg:max-w-md border border-primary
            bg-white shadow-xl flex flex-col z-50
            rounded-xl
          `}
          >
            {/* Header */}
            <div
              onClick={toggleMaximize}
              className={`relative flex items-center justify-between cursor-pointer ease-in duration-5000 p-4 ${isMaximized ? "border-b border-gray-100 flex-shrink-0" : ""}`}
            >
              <div className="flex items-center gap-2">
                <img
                  src={CartIcon1.src}
                  alt="CartIcon"
                  className="inline-block w-6 h-6 align-middle bg-dark"
                />
                <span className="hidden text-sm bg-primary text-white px-3 mt-1 rounded-lg font-medium lg:block">
                  {items?.length > 0 ? calculateTotalQuantity() : 0}
                </span>
              </div>

              {auth?.user?.hide_price == 0 || auth?.user == null ? (
                <span className="text-base font-semibold text-gray-700">
                  <img
                    src={SaudiRiyal.src || SaudiRiyal}
                    alt="Saudi Riyal"
                    className="inline-block w-3 h-3 align-middle"
                  />
                  {calculateTotalPrice()} (VAT included)
                </span>
              ) : (
                ""
              )}

              <ButtonCircle3 className="w-8 h-8">
                {isMaximized ? (
                  <FaMinus className="text-lg hover:text-primary" />
                ) : (
                  <FaPlus className="text-lg hover:text-primary" />
                )}
              </ButtonCircle3>
            </div>

            {/* Scrollable Items */}
            {isMaximized && (
              <div className="flex-grow hiddenScrollbar overflow-y-auto px-5">
                {items.map((item) => renderProduct(item as any))}
              </div>
            )}

            {/* Footer */}
            {isMaximized && (
              <div className="shrink-0 bg-white p-5 border-t border-gray-100 flex flex-col items-center">
                <div className="w-full flex items-center justify-between gap-4">
                  <ButtonSecondary
                    sizeClass="py-2 px-8 font-medium"
                    onClick={() => handleCheckout()}
                    className="rounded-lg bg-primary text-white"
                  >
                    Checkout
                  </ButtonSecondary>
                  <ButtonSecondary
                    sizeClass="py-2 px-8 font-medium"
                    onClick={() => handleClear()}
                    className=" rounded-lg bg-primary text-white hover:bg-gray-200 text-gray-800"
                  >
                    Empty Cart
                  </ButtonSecondary>
                </div>
              </div>
            )}
          </div>
        </Transition>
      )}
    </>
  );
};

export default CartSideBar;
