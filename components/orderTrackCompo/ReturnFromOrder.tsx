import React from 'react'
import { Flex } from '../reusables'

type Props = {}

const ReturnFromOrder = (props: Props) => {
  return (
    <div className='p-10 font-primaryFont'>
      <p className='font-semibold text-lg text-orderTrackMainColor'>Items from the order</p>

      {/* from md to upper device */}
      <div className='hidden md:block'>
        <Flex className='w-full mt-10 justify-between py-4 px-6 bg-[#f0f0f0] rounded-lg font-semibold text-sm text-orderTrackSubColor'>
          <p>Product</p>
          <Flex className='w-[300px] justify-between'>
            <p>Quantity</p>
            <p>Total Price</p>
          </Flex>
        </Flex>

        <Flex className="justify-between w-full items-center p-4 rounded-lg">
          {/* Product Image */}
          <Flex className="items-start justify-center gap-5 ">
            <img className='w-[80px] h-[80px] bg-gray-400' src="#" alt="#" />
            {/* Product Details */}
            <div className="">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-orderTrackMainColor text-sm">Cotton T-Shirt</h3>
              </div>

              <p className="text-xs text-orderTrackSubColor mb-1">T-Shirt</p>

              <Flex className="items-center gap-4 text-xs text-gray-500">
                <span>Color: <span className="text-orderTrackSubColor">Green</span></span>
                <span>Section: <span className="text-orderTrackSubColor">3-seater</span></span>
              </Flex>

              <p className="text-xs text-orderTrackSubColor mt-1">
                Delivery: <span className="text-orderTrackSubColor">06 June, 2025</span>
              </p>
            </div>
          </Flex>

          {/* Price */}
          <Flex className="w-[300px] justify-between">
            <p className='ml-6'>1</p>
            <div>
              <p className="font-semibold text-orderTrackMainColor">৳ 549</p>
              <p className="text-xs text-orderTrackSubColor">Includes GST</p>
            </div>
          </Flex>
        </Flex>
      </div>

      {/* to md device */}
      <div className='md:hidden'>
        <Flex className='w-full mt-10  justify-between py-4 px-6 rounded-lg bg-[#f0f0f0] font-semibold text-sm text-orderTrackSubColor'>
          <Flex className='w-full justify-between sm:flex-row flex-col'>
            <div>
              <p className='text-orderTrackSubColor text-center sm:text-start'>Product</p>
              <Flex className="items-start justify-center gap-5 mt-4">
                <img className='w-[80px] h-[80px] bg-gray-400' src="#" alt="#" />
                {/* Product Details */}
                <div className="">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-orderTrackMainColor text-sm">Cotton T-Shirt</h3>
                  </div>

                  <p className="text-xs text-gray-500 mb-1">T-Shirt</p>

                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Color: <span className="text-orderTrackSubColor">Green</span></span>
                    <span>Section: <span className="text-orderTrackSubColor">3-seater</span></span>
                  </div>

                  <p className="text-xs text-gray-500 mt-1">
                    Delivery: <span className="text-orderTrackSubColor">06 June, 2025</span>
                  </p>
                </div>
              </Flex>
            </div>

            <Flex className='mt-4 sm:mt-0 sm:flex-col justify-around items-center sm:justify-between'>
              <div>
                <p>Quantity</p>
                <p className='ml-6 text-orderTrackMainColor'>1</p>
              </div>
              <div>
                <p>Total Price</p>
                <p className="font-semibold text-orderTrackMainColor">৳ 549</p>
                <p className="text-xs text-gray-500">Includes GST</p>
              </div>
            </Flex>
          </Flex>
        </Flex>
      </div>
    </div>
  )
}

export default ReturnFromOrder