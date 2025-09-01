'use client'
import React from 'react'
import { Flex } from '@/components/reusables'
import { OrderSingleCart } from '../checkout'
import { checkoutData } from '@/app/api/fakeApi/productCartDetails'

type Props = {}

const AllWishList = (props: Props) => {
  return (
      <Flex className='flex-col items-center lg:flex-row justify-center gap-10 lg:justify-between mt-10 mb-20 lg:items-start'>
      {/* Select All and Delete */}
      <Flex className='flex-col gap-10 w-full lg:w-[900px]'>
        <Flex className="items-center justify-between bg-[#fff] rounded-full p-5 ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0]">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              className="w-4 h-4 rounded"
            />
            <span className="text-gray-600">Select All</span>
          </div>
          <button
            className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Delete
          </button>
        </Flex>

        {/* Cart Items */}
        <div className="p-5 bg-[#fff] rounded-3xl ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0]">
          {
            checkoutData.map((items) => (
              <OrderSingleCart
                key={items.id}
                id={items?.id.toString()}
                title={items?.title}
                image={items?.image}
                size={items?.size}
                color={items?.color}
                price={items?.price}
                quantity={1}
                onIncrease={id => { }}
                onDecrease={id => { }}
                onRemove={id => { }}
              />
            ))
          }
        </div>
      </Flex>

      <div className="w-full lg:w-fit p-5 lg:p-10 rounded-3xl bg-[#fff] ring ring-[#b8bbc5] ring-offset-4 ring-offset-[#f0f0f0]">
        <h3 className="text-xl font-semibold mb-6">Order Summary</h3>

        {/* Coupon Code */}
        <div className="mb-6">
          <Flex className="flex-wrap gap-2">
            <input
              type="text"
              placeholder="Coupon Code"
              className="flex-1 px-4 py-2 bg-[#00000022] placeholder-[#00000088] border border-gray-200 rounded-lg outline-none"
            />
            <button className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors">
              Apply
            </button>
          </Flex>
        </div>

        {/* Price Breakdown */}
        <ul className="mb-6">
          <li className="mt-3 flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">$</span>
          </li>
          <li className="mt-3 flex justify-between">
            <span className="text-gray-600">Discount (-10%)</span>
            <span className="font-medium text-red-600">-$</span>
          </li>
          <li className="mt-3 flex justify-between">
            <span className="text-gray-600">Delivery Fee</span>
            <span className="font-medium">$</span>
          </li>
          <hr className="border-gray-200" />
          <li className="mt-3 flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-semibold">$</span>
          </li>
        </ul>

        {/* Checkout Button */}
        <button className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
          Go to Checkout →
        </button>
      </div>
    </Flex >
  )
}

export default AllWishList