import React from 'react'
import { Flex } from '../reusables'

type Props = {}

const ReturnFromOrder = (props: Props) => {
  return (
    <div className='p-10 font-primaryFont'>
      <p className='font-semibold text-lg text-orderTrackMainColor'>Items from the order</p>
      <div className='overflow-x-scroll'>
        <Flex className='w-full mt-10 justify-between py-4 px-6 bg-[#f0f0f0] rounded-lg font-semibold text-sm text-orderTrackSubColor'>
          <p>Product</p>
          <Flex className='gap-40'>
            <p>Quantity</p>
            <p>Total Price</p>
          </Flex>
        </Flex>

        <Flex className="justify-between w-full items-center p-4 rounded-lg">
          {/* Product Image */}
          <div className=" flex items-start justify-center mr-4 flex-shrink-0">
            <img className='w-[80px] h-[80px] bg-gray-400' src="#" alt="#" />
            {/* Product Details */}
            <div className="">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-gray-900 text-sm">Cotton T-Shirt</h3>
              </div>

              <p className="text-xs text-gray-500 mb-1">T-Shirt</p>

              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <span>Color: <span className="text-gray-700">Green</span></span>
                <span>Section: <span className="text-gray-700">3-seater</span></span>
              </div>

              <p className="text-xs text-gray-500 mt-1">
                Delivery: <span className="text-gray-700">06 June, 2025</span>
              </p>
            </div>
          </div>

          {/* Price */}
          <Flex className="gap-40">
            <p>1</p>
            <div>
              <p className="font-semibold text-gray-900">৳ 549</p>
              <p className="text-xs text-gray-500">Includes GST</p>
            </div>
          </Flex>
        </Flex>
      </div>
    </div>
  )
}

export default ReturnFromOrder