"use client"
import React from 'react'
import { BiHeart, BiStar } from 'react-icons/bi'
import CartButton from './CartButton';
import Flex from './Flex';
import { CgEye } from 'react-icons/cg';
import CartDiscountBadge from './CartDiscountBadge';

type ProductCardProps = {
  title: string;
  image: string;
  discount?: number;
  rating: number;
  price: number;
  oldPrice?: number;
};

const ProductCards = ({ title, image, discount, rating, price, oldPrice }: ProductCardProps) => {
  return (
    <div className="w-[350px] p-5 bg-white rounded-xl shadow-xl border border-[#DBDBDB]">
      {/* Image & Discount */}
      <div className="relative">
        {discount && (
          <CartDiscountBadge discount={discount} />
        )}
        <Flex className='absolute flex-col top-2 right-2 gap-2'>
          <button className=" bg-white p-1 rounded-full shadow">
            <BiHeart className="text-gray-500 text-xl" />
          </button>
          <button className=" bg-white p-1 rounded-full shadow">
            <CgEye className="text-gray-500 text-xl" />
          </button>
        </Flex>
        <img src={image} alt={title} className="w-full h-[250px] bg-gray-200 object-cover" />
      </div>

      {/* Product Info */}
      <div className="p-4 font-primary ">
        <h3 className="text-xl font-semibold text-gray-800 text-center">{title}</h3>

        {/* Rating */}
        <div className="flex justify-center items-center gap-1 text-yellow-500 text-sm my-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <BiStar
              key={i}
              size={16}
              className={i < Math.floor(rating) ? "fill-yellow-500" : "text-gray-300"}
            />
          ))}
          <span className="text-gray-600 ml-1">({rating.toFixed(1)})</span>
        </div>

        {/* Price */}
        <div className="flex justify-center items-center gap-2 mb-3">
          {oldPrice && (
            <span className="line-through text-gray-400 text-sm">
              ৳ {oldPrice.toFixed(2)}
            </span>
          )}
          <span className="text-green-600 font-bold text-lg">৳ {price.toFixed(2)}</span>
        </div>

        {/* Buttons */}
        <Flex className="gap-2 justify-between">
          <CartButton buttonColor='bg-[#009f9f] hover:bg-[#00d0b0]' buttonName="Order Now" onClick={() => { }} />
          <CartButton buttonColor='bg-[#009f9f] hover:bg-[#00d0b0]' buttonName="Add to Cart" onClick={() => { }} />
        </Flex>
      </div>
    </div>
  )
}

export default ProductCards