import Link from 'next/link'
import React from 'react'
import { RiArrowLeftSLine } from 'react-icons/ri'
import { Flex } from '@/components/reusables'
import { orderDetailsHead } from '@/app/api/fakeApi/orderDetails'
import { OrderTracking, ReturnFromOrder } from '@/components/orderTrackCompo'

type Props = {}

const OrderTrackBottom = (props: Props) => {
  return (
    <section className='py-20 lg:w-[850px] m-auto font-primaryFont'>
      <Link href="#" className='font-semibold text-3xl flex items-center gap-0'> <RiArrowLeftSLine className='text-5xl text-[#00000088]' /> Order Details</Link>

      <div className='mt-5 bg-[#fff] rounded-3xl shadow-3xl'>
        <Flex className='flex-wrap md:flex-nowrap sm:items-center gap-5 sm:gap-10 p-10'>
          {
            orderDetailsHead.map((item, i) => (
              <ul key={i}>
                <li className='font-normal text-[12px] text-orderTrackSubColor'>{item.name}</li>
                <li className='font-semibold text-sm text-orderTrackMainColor'>{item.value}</li>
              </ul>
            ))
          }
        </Flex>

        <OrderTracking />

        <ReturnFromOrder />
      </div>
    </section>
  )
}

export default OrderTrackBottom