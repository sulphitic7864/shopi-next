"use client";
import React from "react";
import { ClipLoader } from "react-spinners";

interface LoaderProps {
  loading: boolean;
  color?: string;
  size?: number;
}

const Loader: React.FC<LoaderProps> = ({
  loading,
  color = "#6c296c", // Tailwind "primary" (indigo-500)
  size = 150,
}) => {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs">
      <ClipLoader color={color} loading={loading} size={size} />
    </div>
  );
};

export default Loader;
