"use client"
import Link from 'next/link';
import React from 'react';
import { RiArrowLeftSLine } from "react-icons/ri";
import { Forminput } from '@/components/reusables';

type Props = {}

const OrderTrackTop = (props: Props) => {
  return (
    <section className='pt-10 lg:w-[850px] m-auto font-primaryFont'>
      <Link href="#" className='font-semibold text-3xl flex items-center gap-0 text-orderTrackMainColor'>
        <RiArrowLeftSLine className='text-5xl text-orderTrackSubColor' />
        Product Code
      </Link>

      <ul className='mt-5 flex flex-col gap-5 lg:px-30 p-10 bg-[#fff] rounded-3xl shadow-3xl'>
        <li>
          <Forminput
            type='number'
            name='productCode'
            value='productCode'
            placeholder='Product Code'
            onChange={() => { }}
            className='rounded-none! border-2 border-[#00000088] placeholder:text-orderTrackSubColor' />
        </li>

        <li>
          <Forminput
            type='number'
            name='mobileNumber'
            value='mobileNumber'
            placeholder='Mobile Number'
            onChange={() => { }}
            className='rounded-none! border-2 border-[#00000088] placeholder:text-orderTrackSubColor' />
        </li>

        <li className='flex justify-center'>
          <button type='submit' className='px-10 py-1 bg-[#000] text-[#fff] text-xl rounded-full hover:bg-[#000000d0] cursor-pointer duration-200' >Submit</button>
        </li>
      </ul>
    </section>
  )
}

export default OrderTrackTop