import React from 'react'
import { Container, Flex } from '@/components/reusables'
import { aboutUsHeadData } from '@/app/api/fakeApi/aboutUsData'

type Props = {}

const AboutUsTopSec = (props: Props) => {
  return (
    <section className='bg-[#fff] pt-25 pb-40 font-primaryFont'>
      <Container>
        <Flex className='flex-col lg:flex-row justify-between items-center gap-5'>
          <Flex className='flex-col items-start lg:w-[600px]'>
            <h1 className='text-4xl font-bold text-aboutUsHead'>{aboutUsHeadData.head}</h1>
            <p className='mt-8 text-aboutUsInfo whitespace-pre-line '>{aboutUsHeadData.info}</p>
          </Flex>
          <div>
            <img src='/locals/about-us1.webp' alt='About Us' className='w-[600px]' />
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default AboutUsTopSec