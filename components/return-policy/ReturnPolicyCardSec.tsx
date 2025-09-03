'use client'
import React, { useEffect } from 'react'
import { Flex , ReturnPolicyCards} from '@/components/reusables'
import { returnPolicyCard } from '@/app/api/fakeApi/returnPolicy'
import Aos from 'aos'

type Props = {}

const ReturnPolicyCardSec = (props: Props) => {
  useEffect(() => {
        Aos.init({
          duration: 700,
          once: true,
        })
        Aos.refresh() 
      }, [])
  return (
    <Flex data-aos="zoom-in" className='py-10 justify-center gap-14 font-primaryFont'>
      {
        returnPolicyCard?.map(item => (
          <ReturnPolicyCards 
          key={item.id} 
          returnPolicyNumber={item.id} 
          returnPolicyContent={item.content} />
        ))
      }
    </Flex>
  )
}

export default ReturnPolicyCardSec