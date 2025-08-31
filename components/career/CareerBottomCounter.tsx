import React from 'react'
import { Flex } from '@/components/reusables'
import { careerPageCounter } from '@/app/api/fakeApi/careerData'

type Props = {}

const CareerBottomCounter = (props: Props) => {
  return (
    <Flex className='flex-wrap gap-10 justify-center lg:justify-around mx-10 mb-30 px-20 py-10 bg-career2ndColor rounded-xl font-primaryFont mt-[-100px]'>
      {
        careerPageCounter.map((item, i) => (

          <div key={i} className='flex flex-col items-center gap-2 text-[#fff]'>
            <span className='text-3xl font-semibold'>{item.number}</span>
            <span className='font-normal text-sm'>{item.title}</span>
          </div>
        ))
      }
    </Flex>
  )
}

export default CareerBottomCounter