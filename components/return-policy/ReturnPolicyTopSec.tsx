'use client'
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import { TbRepeat } from "react-icons/tb";
import Aos from 'aos';
import parse from 'html-react-parser'

type Props = {
  refundfPolicyData: any
}

const ReturnPolicyTopSec = ({ refundfPolicyData }: Props) => {

  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh()
  }, [])

  return (
    <Flex className='bg-[#ffffff] py-8 font-primaryFont'>
      <Container className='flex flex-col xl:flex-row justify-between items-start gap-2'>
        <div data-aos="fade-right" className='mt-10'>
          <Flex className='text-returnPolicyHeadColor items-center gap-3'>
            <TbRepeat className='text-3xl p-1 border-2 rounded-sm' />
            <h2 className='font-primary text-3xl font-normal '>
              Refund & Return Policy
            </h2>
          </Flex>
          <p className='font-primary font-normal text-2xl text-returnPolicyInfoColor mt-12 ml-10 md:w-[550px] text-end'>
            {parse(refundfPolicyData)}
          </p>
        </div>
        <img data-aos="fade-left" loading='lazy' src="/locals/return-policy.webp" alt="refund image" className='xl:w-[600px]' />
      </Container>
    </Flex>
  )
}

export default ReturnPolicyTopSec