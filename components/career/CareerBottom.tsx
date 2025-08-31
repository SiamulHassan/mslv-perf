import React from 'react'
import { CareerBottomCards, Flex } from '@/components/reusables'
import { careerBottom } from '@/app/api/fakeApi/careerData'

type Props = {}

const CareerBottom = (props: Props) => {
  return (
    <section className='px-30 py-10 my-10 bg-[#ffffff] font-primaryFont'>
      <Flex>
        <Flex className='flex-wrap gap-5 w-[700px]'>
          {
            careerBottom?.benefits.map((item, i) => (
              <CareerBottomCards
                key={i}
                title={item.title}
                description={item.description}
                icon={<item.icon/>} />
            ))
          }
        </Flex>

        <div>
          <h1 className='text-4xl font-normal'>Your Life At <span className='text-career2ndColor'>Careerly</span></h1>
        </div>
      </Flex>
    </section>
  )
}

export default CareerBottom