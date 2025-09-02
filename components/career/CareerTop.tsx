import React from 'react'
import { Flex } from '@/components/reusables'
import { careerHead } from '@/app/api/fakeApi/careerData'

type Props = {}

const CareerTop = (props: Props) => {
  return (
    <section className='px-10 lg:px-30 py-10 mt-10 bg-[#ffffff] font-primaryFont'>
      <Flex className='flex-col sm:flex-row  items-center justify-between gap-10'>
        <div>
          <h2 className='text-3xl'>{careerHead.subtitle}</h2>
          <h1 className='mt-2 text-4xl font-bold'>{careerHead.title}</h1>
          <p className='mt-5'>{careerHead.description}</p>
          <button className='mt-5 px-6 py-3 border border-[#000000] rounded-full'>{careerHead.button}</button>
        </div>
        <div>
          <img src="/locals/career-banner.webp" alt="career image" />
        </div>
      </Flex>
    </section>
  )
}

export default CareerTop