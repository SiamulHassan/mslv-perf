'use client';
import React from 'react';
import { BiSolidTrash } from 'react-icons/bi';
import { Flex } from '@/components/reusables';
import { useDispatch } from 'react-redux';
import { removeFromwish, updatewishItemqty } from '@/store/slices/WishListslice';

type CartItemProps = {
  id: string;
  img: any;
  name: string;
  size: string;
  color: string;
  price: number;
  qty: number;
};

const WishListSingleCard = ({
  id,
  img,
  name,
  size,
  color,
  price,
  qty,
}: CartItemProps) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeFromwish({ id }));
  };

  const handleQuantityChange = (newQuantity: number) => {
    dispatch(updatewishItemqty({ id, qty: newQuantity }));
  };

  return (
    <div className='w-full p-4 bg-white rounded-2xl shadow-sm ring ring-[#ededed] flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center'>
      {/* Left Side: Image + Info */}
      <div className='flex items-start lg:items-center gap-4 flex-1'>
        <img
          src={Array.isArray(img) ? img[0] : img ?? "./placeholder.png"}
          alt={name}
          className='w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover border border-gray-200'
        />

        <div className='text-cartMainColor'>
          <h3 className='font-semibold text-cartListHeadSize'>{name}</h3>
          <p className='font-semibold text-cartListInfoSize'>Size: {size}</p>
          <p className=' font-semibold text-cartListInfoSize flex items-center gap-2'>
            Color:
            <span
              style={{ backgroundColor: color }}
              className='w-3 h-3 inline-block'
            ></span>
          </p>
          <p className='mt-4 font-semibold text-cartListInfoSize'>
            ৳{price ? price?.toLocaleString() : '--'}
          </p>
        </div>
      </div>

      {/* Right Side: Quantity + Delete */}
      <div className='flex flex-row  md:flex-col  items-center  md:items-end  gap-3'>
        {/* Delete Button */}
        <button
          onClick={handleRemove}
          className='shrink-0 h-9 w-9 flex items-center justify-center text-red-500 hover:text-red-600 md:self-end cursor-pointer'
        >
          <BiSolidTrash size={22} />
        </button>

        {/* Quantity Controls */}
        <Flex className='w-[110px] md:w-[120px] items-center justify-between gap-2 bg-[#f0f0f0] rounded-full px-3  mt-1'>
          <button
            type='button'
            onClick={() => handleQuantityChange(qty - 1)}
            className='text-gray-600 font-bold text-lg hover:text-gray-800 transition-colors cursor-pointer p-1'
          >
            -
          </button>
          <span className='text-gray-800 font-medium'>{qty}</span>
          <button
            type='button'
            onClick={() => handleQuantityChange(qty + 1)}
            className='text-gray-600 font-bold text-lg hover:text-gray-800 transition-colors cursor-pointer p-2'
          >
            +
          </button>
        </Flex>
      </div>
    </div>
  );
};

export default WishListSingleCard;
