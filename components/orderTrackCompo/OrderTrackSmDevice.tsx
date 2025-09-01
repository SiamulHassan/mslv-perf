import { orderTrackData } from '@/app/api/fakeApi/orderTracking'
import React from 'react'
import { Flex } from '../reusables'

type Props = {}

const OrderTrackSmDevice = (props: Props) => {
  return (
    <Flex className="relative mt-6 gap-2 sm:hidden h-[400px] items-stretch">
      {/* Vertical progress line */}
      <div className='relative mt-6 w-2 bg-gray-300 rounded-full'>
        <div className="absolute left-0 top-0 w-2 h-full bg-red-400 rounded-full" style={{ height: '60%' }}>

        </div>


        {/* Active progress line */}
        <div className='absolute left-0 flex flex-col justify-around h-full'>
          <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-red-500 border-white"></div>
          <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-red-500 border-white"></div>
          <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-red-500 border-white"></div>
          <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-gray-500 border-white"></div>
          <div className="w-2 h-2 rounded-full bg-[#fff] outline-8 outline-gray-500 border-white"></div>
        </div>
      </div>

      {/* Steps */}
      <Flex className='flex-col h-full justify-around pt-6'>
        {
          orderTrackData?.map((step) => (

            <div key={step.id} className="relative flex items-center">
              {/* Progress circle */}
              <div >

              </div>

              {/* Icon */}
              <div className="ml-6 sm:ml-8 mr-4">
                <step.icon
                  size={20}
                  className='text-purple-600'
                />
              </div>

              {/* Step content */}
              <div className="flex-1">
                <h3 className='font-semibold text-lg'>
                  {step.title}
                </h3>
                <p className='text-base font-medium text-orderTrackSubColor'>
                  {step.date}
                </p>
              </div>
            </div>
          ))
        }
      </Flex>
    </Flex>
  )
}

export default OrderTrackSmDevice