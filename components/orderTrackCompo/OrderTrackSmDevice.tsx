import { orderTrackData } from '@/app/api/fakeApi/orderTracking'
import React from 'react'
import { Flex } from '../reusables'

const OrderTrackSmDevice = ({ orderData }: any) => {

  const status = orderData?.status

  let barStyle = '';
  if (!status) {
    barStyle = "0%"
  }
  else if (status === 'returned') {
    barStyle = '10%'
  } else if (status === 'pending') {
    barStyle = '30%'
  } else if (status === 'order-placed') {
    barStyle = '50%'
  } else if (status === 'shipped') {
    barStyle = '70%'
  } else if (status === 'delivered') {
    barStyle = '100%'
  }else{
    barStyle = '0%'
  }

  return (
    <Flex className="relative mt-6 gap-2 sm:hidden h-[400px] items-stretch">
      {/* Vertical progress line */}
      <div className='relative mt-6 w-2 bg-gray-300 rounded-full'>
        <div className="absolute left-0 top-0 w-2 h-full bg-red-400 rounded-full" style={{ height: barStyle }}></div>

        {/* Active progress line */}
        <div className='absolute left-0 flex flex-col justify-around h-full'>
          {orderTrackData?.map((step, index) => {
            // Define the order of statuses
            const statusOrder = [
              'returned',
              'pending',
              'order-placed',
              'shipped',
              'delivered',
            ];

            // Find the current step index
            const currentStepIndex = statusOrder.indexOf(status);

            // Circle is red if it's <= current index
            const isCompleted = index <= currentStepIndex;

            return (
              <div
                key={step.id}
                className={`w-2 h-2 rounded-full bg-white border-white outline-8 ${isCompleted ? 'outline-red-500' : 'outline-gray-400'
                  }`}
              ></div>
            );
          })}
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