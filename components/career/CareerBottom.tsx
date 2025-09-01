import React from 'react'
import { CareerBottomCards, Flex } from '@/components/reusables'
import { careerBottom } from '@/app/api/fakeApi/careerData'

type Props = {}

const CareerBottom = (props: Props) => {
  return (
    <section className='px-10 lg:px-30 lg:pt-10 pb-30 my-10 bg-[#ffffff] font-primaryFont'>
      <Flex className='flex-col lg:flex-row justify-between items-center gap-10'>
        <Flex className='mt-10 lg:mt-30 flex-wrap gap-5 lg:w-[700px]'>
          {
            careerBottom?.benefits.map((item, i) => (
              <CareerBottomCards
                key={i}
                title={item.title}
                description={item.description}
                icon={<item.icon />} />
            ))
          }
        </Flex>

        <div className='lg:w-[350px]'>
          <h1 className='text-4xl font-normal'>Your Life At <span className='text-career2ndColor'>Careerly</span></h1>
          <p className='mt-5 text-careerText2ndColor'>{careerBottom.description}</p>
          <a href="#">
            <button className='mt-5 px-10 py-3 bg-career2ndColor text-[#fff] rounded-full'>Learn More</button>
          </a>
        </div>
      </Flex>
    </section>
  )
}

export default CareerBottom