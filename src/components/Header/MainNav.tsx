"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react"; // Import useState and useEffect

import ButtonCircle3 from "@/shared/Button/ButtonCircle3";
import Logo from "@/shared/Logo/Logo";

import CartSideBar from "../CartSideBar";
import MenuBar from "./MenuBar";
import TopLink from "./TopLink";
import { RootState } from "@/redux/rootReducer";
import { useSelector } from "react-redux";
import { FaUser } from "react-icons/fa";
import ButtonSecondary from "@/shared/Button/ButtonSecondary";

const MainNav = () => {
  const auth = useSelector((state: RootState) => state.auth);
  const cart = useSelector((state: RootState) => state.cart.items);
  const [mounted, setMounted] = useState(false); // Add mounted state

  // This useEffect hook ensures the code inside it runs only on the client
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex items-center justify-between py-1 bg-white-100 text-[hsl(var(--foreground))]">
      <div className="flex-1 lg:hidden">
        <MenuBar />
      </div>

      <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
        <Logo />
        <TopLink />
      </div>

      <div className="flex flex-wrap items-center gap-4 ml-auto mt-3 lg:mt-0">
        {/*
          Conditionally render the user section only after the component has mounted.
          This ensures the initial server render and client render match.
        */}
        {mounted && auth?.user && (
          <div className="flex items-center gap-1">
            <ButtonCircle3
              className="overflow-hidden bg-secondary/10 dark:bg-primary/10"
              size="w-9 h-9"
            >
              <FaUser className="text-secondary dark:text-primary" />
            </ButtonCircle3>
            <Link
              href="/profile"
              className="hidden sm:inline-block text-xs sm:text-base md:text-md text-primary whitespace-nowrap"
            >
              {auth?.user?.first_name || ""}
            </Link>
          </div>
        )}

        <div className="flex items-center">
          <CartSideBar />
        </div>

        <div className="flex items-center me-2">
          <ButtonSecondary
            href={mounted && cart?.length > 0 ? "/products" : "/"}
            className="bg-secondary hover:bg-secondary/80 text-white font-normal px-3 sm:px-4 md:px-6 py-1 sm:py-1.5 md:py-2 rounded-full text-sm sm:text-base md:text-lg transition duration-300 whitespace-nowrap"
          >
            Order Now
          </ButtonSecondary>
        </div>
      </div>
    </div>
  );
};

export default MainNav;
