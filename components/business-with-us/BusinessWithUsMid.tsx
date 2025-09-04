'use client'
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import { businessWithUsApi } from '@/app/api/fakeApi/businessWithUs'
import Aos from 'aos'

type Props = {}

const BusinessWithUsMid = (props: Props) => {
  useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() // ensures it re-checks DOM
		}, [])
  return (
    <section data-aos="fade-up" className='bg-[#fff] py-20 font-primaryFont'>
      <Container>
        <Flex className='flex-col lg:flex-row items-center justify-center gap-15 text-businessWithUsSubSize'>

          <ul className='lg:w-[600px] p-10 bg-[#f0f0f0] rounded-2xl'>
            <li className='mt-6'>{businessWithUsApi.our_offers.title_bengali}</li>
            {
              businessWithUsApi?.our_offers.benefits_bengali.map((service, index) => (
                <li key={index} className='list-disc lg:ml-30 my-2'>{service}</li>
              ))
            }

            <li className='mt-6'>{businessWithUsApi.order_process.title_bengali}</li>
            {
              businessWithUsApi?.order_process.process_bengali.map((service, index) => (
                <li key={index} className='list-disc lg:ml-30 my-2'>{service}</li>
              ))
            }
          </ul>

          <div>
            <img loading='lazy' src="/locals/business-with-us-2.webp" alt="images" className='lg:h-[600px]' />
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default BusinessWithUsMid