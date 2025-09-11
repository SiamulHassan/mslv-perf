'use client'
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import Aos from 'aos'
import parse from 'html-react-parser'

type Props = {
  shippingPolicyData: any;
}

const ShippingPolicy = ({ shippingPolicyData }: Props) => {

  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])

  return (
    <section data-aos="fade-up" className='bg-[#ffffff] py-6 font-primaryFont text-termsConditionsSubColor'>
      <Container>
        <Flex className='flex-col items-center justify-between gap-10'>
          <ul className='w-fit font-primary font-normal text-base p-10 bg-[#fff] rounded-4xl shadow-xl border border-[#ededed]'>
            <li className='font-semibold'>Shipping Policy:</li>
            {
              shippingPolicyData?.map((item: any, i: number) => (
                <li key={i} className='flex gap-2 mt-4 ml-4'>
                  <span>{i + 1 + '.'}</span>
                  {parse(item)}
                </li>
              ))
            }
          </ul>

          <div className='md:w-[600px]'>
            <img loading='lazy' src="/locals/shipping-policy.webp" alt="terms and conditions" />
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default ShippingPolicy