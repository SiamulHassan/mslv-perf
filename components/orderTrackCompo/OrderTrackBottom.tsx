import Link from 'next/link'
import React from 'react'
import { RiArrowLeftSLine } from 'react-icons/ri'
import { Flex } from '@/components/reusables'
import { orderDetailsHead } from '@/app/api/fakeApi/orderDetails'

type Props = {}

const OrderTrackBottom = (props: Props) => {
  return (
    <section className='py-20 lg:w-[850px] m-auto'>
      <Link href="#" className='font-semibold text-3xl flex items-center gap-0'> <RiArrowLeftSLine className='text-5xl text-[#00000088]' /> Order Details</Link>

      <div className='mt-5 bg-[#fff] rounded-3xl shadow-3xl'>
        <Flex className='flex-wrap sm:flex-nowrap sm:items-center gap-5 sm:gap-8 p-10'>
          {
            orderDetailsHead.map((item, i) => (
              <ul key={i}>
                <li className='font-normal text-[10px] text-[#00000099]'>{item.name}</li>
                <li className='font-semibold text-[12px] text-[#000]'>{item.value}</li>
              </ul>
            ))
          }
        </Flex>

        <div className='p-10 border-b border-t border-[#00000022]'>
          <p className='font-semibold text-lg text-[#000]'>Order Tracking</p>
        </div>

        <div className='p-10'>
          <p className='font-semibold text-lg text-[#000]'>Return From Order</p>
        </div>
      </div>
    </section>
  )
}

export default OrderTrackBottom