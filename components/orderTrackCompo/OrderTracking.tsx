import React from 'react'
import { Flex } from '@/components/reusables'
import { orderTrackData } from '@/app/api/fakeApi/orderTracking'
import OrderTrackSmDevice from './OrderTrackSmDevice'

type Props = {}

const OrderTracking = (props: Props) => {
  return (
    <div className="p-10 border-b border-t border-[#00000022] font-primaryFont">

      <p className='font-semibold text-lg text-orderTrackMainColor'>Items from the order</p>
      <div className="relative mt-10 hidden sm:block">
        {/* Icons above the progress bar */}
        <Flex className="justify-around">
          {
            orderTrackData?.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                {/* Icon */}
                <div className="mb-6">
                  <step.icon
                    size={24}
                    className="text-purple-600"
                  />
                </div>
              </div>
            ))
          }
        </Flex>

        {/* Progress Line */}
        <div className="relative mt-5 h-2 bg-gray-300 rounded-full">
          <div
            className="h-full bg-red-500 rounded-full"
            style={{ width: '60%' }}
          ></div>


          {/* Progress circles on the line */}
          <Flex className="absolute top-0 justify-around w-full">
            {/* Completed circles */}
            <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-red-500 border-white"></div>
            <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-red-500 border-white"></div>
            <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-red-500 border-white"></div>
            {/* Pending circles */}
            <div className="w-2 h-2 rounded-full  bg-[#fff] outline-8 outline-gray-500 border-white"></div>
            <div className="w-2 h-2 rounded-full  bg-[#fff] outline-8 outline-gray-500 border-white"></div>
          </Flex>
        </div>

        {/* Step labels */}
        <div className="flex justify-around mt-8">
          {
            orderTrackData?.map((step) => (
              <div key={step.id} className="text-center">
                <h3 className="font-semibold text-sm">{step.title}</h3>
                <p className="text-xs font-medium text-orderTrackSubColor">{step.date}</p>
              </div>
            ))
          }
        </div>
      </div>

      {/* for small device */}
      <OrderTrackSmDevice />
    </div>
  )
}

export default OrderTracking