import React from 'react'
import { Flex } from '@/components/reusables'
import { orderTrackData } from '@/app/api/fakeApi/orderTracking'
import OrderTrackSmDevice from './OrderTrackSmDevice'

const OrderTracking = ({ orderData }: any) => {

  const status = orderData?.status

  let barStyle = '';
  if(!status){
    barStyle = "0%"
  }
  else if (status === 'returned') {
    barStyle = '10%'
  } else if(status === 'pending') {
    barStyle = '30%'
  } else if(status === 'order-placed') {
    barStyle = '50%'
  } else if(status === 'shipped') {
    barStyle = '70%'
  } else if(status === 'delivered') {
    barStyle = '100%'
  } else {
    barStyle = '0%'
  }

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
            style={{ width: barStyle }}
          ></div>


          {/* Progress circles on the line */}
          <Flex className="absolute top-0 justify-around w-full">
  {orderTrackData?.map((step, index) => {
    // The order of your statuses must match your steps order
    const statusOrder = [
      'returned',
      'pending',
      'order-placed',
      'shipped',
      'delivered',
    ];

    // Get current step index
    const currentStepIndex = statusOrder.indexOf(orderData?.status);

    // Check if this circle should be red
    const isCompleted = index <= currentStepIndex;

    return (
      <div
        key={step.id}
        className={`w-2 h-2 rounded-full bg-white border-white outline-8 ${
          isCompleted ? 'outline-red-500' : 'outline-gray-400'
        }`}
      ></div>
    );
  })}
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
      <OrderTrackSmDevice orderData={orderData}/>
    </div>
  )
}

export default OrderTracking