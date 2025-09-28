import React from 'react'
import { Flex } from '../reusables'

const ReturnFromOrder = ({ orderData }: any) => {

  const items = orderData?.items
  // console.log(items)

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

        {
          items && items?.map((item: any) => (
            <Flex key={item.id} className="justify-between w-full items-center p-4 rounded-lg">
              {/* Product Image */}
              <Flex className="items-center justify-center gap-5 ">
                <img className='w-[80px] h-[80px] bg-gray-400' src={item?.image} alt={item?.name} />
                {/* Product Details */}
                <div className="">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-orderTrackMainColor text-sm">{item?.name}</h3>
                  </div>
                  <p className="text-xs text-orderTrackSubColor mt-1">
                    Delivery: <span className="text-orderTrackSubColor">06 June, 2025</span>
                  </p>
                </div>
              </Flex>

              {/* Price */}
              <Flex className="w-[300px] justify-between">
                <p className='ml-6'>{item?.qty}</p>
                <div>
                  <p className="font-semibold text-orderTrackMainColor">৳ {item?.price}</p>
                  <p className="text-xs text-orderTrackSubColor">Includes GST</p>
                </div>
              </Flex>
            </Flex>
          ))
        }
      </div>

      {/* to md device */}
      <div className='md:hidden'>
        <Flex className='w-full mt-10  justify-between py-4 px-6 rounded-lg bg-[#f0f0f0] font-semibold text-sm text-orderTrackSubColor'>
          {
            items?.map((item: any) => (
              <Flex key={item.id} className='w-full justify-between sm:flex-row flex-col'>
                <div>
                  <p className='text-orderTrackSubColor text-center sm:text-start'>Product</p>
                  <Flex className="items-center justify-center gap-5 mt-4">
                    <img className='w-[80px] h-[80px] bg-gray-400' src={item?.image} alt={item?.name} />
                    {/* Product Details */}
                    <div>
                      <h3 className="font-semibold text-orderTrackMainColor text-sm">{item?.name}</h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Delivery: <span className="text-orderTrackSubColor">06 June, 2025</span>
                      </p>
                    </div>
                  </Flex>
                </div>

                <Flex className='mt-4 sm:mt-0 sm:flex-col justify-around items-center sm:justify-between'>
                  <div>
                    <p>Quantity</p>
                    <p className='ml-6 text-orderTrackMainColor'>{item?.qty}</p>
                  </div>
                  <div>
                    <p>Total Price</p>
                    <p className="font-semibold text-orderTrackMainColor">৳ {item?.price}</p>
                    <p className="text-xs text-gray-500">Includes GST</p>
                  </div>
                </Flex>
              </Flex>
            ))
          }
        </Flex>
      </div>
    </div>
  )
}

export default ReturnFromOrder