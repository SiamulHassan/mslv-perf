'use client'
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import { businessWithUsApi } from '@/app/api/fakeApi/businessWithUs'
import Aos from 'aos'

type Props = {}

const BusinessWithUsBottom = (props: Props) => {
  useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() // ensures it re-checks DOM
		}, [])
  return (
    <section data-aos="fade-up" className='py-20 font-primaryFont'>
      <Container>
        <Flex className='flex-col-reverse lg:flex-row items-center justify-center gap-15 text-businessWithUsSubSize'>

          <div>
            <img loading='lazy' src="/locals/business-with-us-3.webp" alt="images" className='lg:h-[600px]' />
          </div>

          <ul className='lg:w-[600px] p-10 bg-[#fff] rounded-2xl shadow-2xl'>
            <li className='mt-6'>{businessWithUsApi.contact_section.title_bengali}</li>
            <li className='mt-6'>{businessWithUsApi.contact_section.description_bengali}</li>
            {
              businessWithUsApi?.contact_section.contact_info.map((service, index) => (
                <li key={index} className='list-disc lg:ml-30 my-2'>{service}</li>
              ))
            }
          </ul>
        </Flex>
      </Container>
    </section>
  )
}

export default BusinessWithUsBottom