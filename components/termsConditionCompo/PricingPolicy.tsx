'use client'
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import Aos from 'aos'
import parse from 'html-react-parser'

type Props = {
  pricingPolicyData: any;
}

const PricingPolicy = ({ pricingPolicyData }: Props) => {

  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])

  return (
    <section className='bg-[#ffffff] py-6 font-primaryFont text-termsConditionsSubColor'>
      <Container>
        <Flex data-aos="fade-up" className='flex-col-reverse md:flex-row items-center justify-between gap-10'>
          <div>
            <img loading='lazy' src="/locals/pricing-policy.webp" alt="terms and conditions" className='' />
          </div>

          <ul className='w-fit font-primary font-normal text-base p-10 bg-[#fff] rounded-4xl shadow-xl border border-[#ededed]'>
            <li>Pricing Policy:</li>
            {
              pricingPolicyData?.map((item: any, i: number) => (
                <li key={i} className='flex gap-2 mt-4 ml-4'>
                  <span>{i + 1 + '.'}</span>
                  {parse(item)}
                </li>
              ))
            }
          </ul>
        </Flex>
      </Container>
    </section>
  )
}

export default PricingPolicy