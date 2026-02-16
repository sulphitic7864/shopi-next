"use client";
import React from "react";
import { FaSearch } from "react-icons/fa";
import Button from "@/shared/Button/Button";

const SearchIcon = () => {
  return (
    <>
      <Button
        href="/"
        className="flex items-center gap-1 text-white transition"
        aria-label="Search"
      >
        <FaSearch size={16} />
      </Button>
    </>
  );
};
export default SearchIcon;
