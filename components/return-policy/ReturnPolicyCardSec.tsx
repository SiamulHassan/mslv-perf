'use client'
import React, { useEffect } from 'react'
import { Flex, ReturnPolicyCards } from '@/components/reusables'
import { returnPolicyCard } from '@/app/api/fakeApi/returnPolicy'
import Aos from 'aos'

type Props = {
  refundPolicyCartData: any
}

const ReturnPolicyCardSec = ({ refundPolicyCartData }: Props) => {
  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh()
  }, [])
  return (
    <Flex data-aos="zoom-in" className='py-10 flex-col lg:flex-row justify-center gap-14 font-primaryFont'>
      {
        refundPolicyCartData?.map((item: any, i: number) => (
          <ReturnPolicyCards
            key={i}
            returnPolicyNumber={i + 1}
            returnPolicyContent={item} />
        ))
      }
    </Flex>
  )
}

export default ReturnPolicyCardSec