import React from 'react';
import ProductCard from './ProductCard';

const page = () => {
  return (
    <div>
      <div className=" container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        <ProductCard />
      </div>
    </div>
  );
};

export default page;
