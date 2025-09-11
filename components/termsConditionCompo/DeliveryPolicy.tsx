'use client'
import React, { useEffect } from 'react'
import { Flex } from '@/components/reusables'
import Aos from 'aos'
import parse from 'html-react-parser'

type Props = {
  deliveryPolicyData: any;
}

const DeliveryPolicy = ({ deliveryPolicyData }: Props) => {
  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])
  return (
    <section className='py-6 font-primaryFont text-termsConditionsSubColor'>
      <Flex data-aos="fade-up" className=' flex-col md:flex-row items-center gap-10 justify-between'>
        <ul className='font-primary font-normal text-base px-10 md:px-20 py-8 bg-[#fff] rounded-4xl shadow-xl border border-[#ededed]'>
          <li>Delivery Policy:</li>
          {
            deliveryPolicyData?.map((item: any, i: number) => (
              <li key={i} className='flex gap-2 mt-4 ml-4'>
                <span>{i + 1 + '.'}</span>
                {parse(item)}
              </li>
            ))
          }
        </ul>

        <div>
          <img loading='lazy' src="/locals/delivery-policy.webp" alt="terms and conditions" />
        </div>
      </Flex>
    </section>
  )
}

export default DeliveryPolicy