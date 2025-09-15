'use client'
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import { businessWithUsApi } from '@/app/api/fakeApi/businessWithUs'
import Aos from 'aos'
import Image from 'next/image'

const BusinessWithUsTop = () => {
  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])
  return (
    <Container data-aos="fade-up" className='py-20 font-primaryFont'>
      <Flex className='flex-col-reverse lg:flex-row items-center justify-center gap-15'>
        <div>
          <Image loading='lazy' src="/locals/business-with-us-1.webp" alt="images" className='lg:h-[600px]' />
        </div>

        <ul className='lg:w-[600px] p-10 bg-[#fff] rounded-2xl shadow-2xl'>
          <li className='text-businessWithUsHeadSize'>{businessWithUsApi.title}</li>
          <li className='my-6 text-businessWithUsSubHeadSize'>{businessWithUsApi.secondHead}</li>
          <li>{businessWithUsApi.description_bengali}</li>
          <li className='mt-6'>{businessWithUsApi.offer_title_bengali}</li>
          {
            businessWithUsApi?.services_bengali.map((service, index) => (
              <li key={index} className='list-disc lg:ml-25 my-2 text-businessWithUsMainColor text-businessWithUsSubSize'>{service}</li>
            ))
          }
        </ul>
      </Flex>
    </Container>
  )
}

export default BusinessWithUsTop