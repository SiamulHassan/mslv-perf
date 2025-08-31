import React from 'react'
import { Container, Flex } from '@/components/reusables'
import { businessWithUsApi } from '@/app/api/fakeApi/businessWithUs'

type Props = {}

const BusinessWithUsTop = (props: Props) => {
  return (
    <Container className='py-20 font-primaryFont'>
      <Flex className='flex-col-reverse lg:flex-row items-center justify-center gap-15'>
        <div>
          <img loading='lazy' src="/locals/23. Business With Us.webp" alt="images" className='lg:h-[600px]' />
        </div>

        <ul className='lg:w-[600px] p-10 bg-[#fff] rounded-2xl shadow-2xl'>
          <li className='text-4xl'>{businessWithUsApi.title}</li>
          <li className='my-6 text-2xl'>{businessWithUsApi.secondHead}</li>
          <li>{businessWithUsApi.description_bengali}</li>
          <li className='mt-6'>{businessWithUsApi.offer_title_bengali}</li>
          {
            businessWithUsApi?.services_bengali.map((service, index) => (
              <li key={index} className='list-disc lg:ml-30 my-2'>{service}</li>
            ))
          }
        </ul>
      </Flex>
    </Container>
  )
}

export default BusinessWithUsTop