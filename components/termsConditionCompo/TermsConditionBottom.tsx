'use client'
import React, { useEffect } from 'react'
import { Container } from '@/components/reusables'
import { termsAndConditions } from '@/app/api/fakeApi/termsCondition'
import Aos from 'aos'

type Props = {}

const TermsConditionBottom = (props: Props) => {
  useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() // ensures it re-checks DOM
		}, [])
  return (
    <section data-aos="fade-up" className='py-10 font-primary font-primaryFont text-termsConditionsSubColor'>
      <Container>

        <ul>
          <li className='font-semibold'>{termsAndConditions?.color_and_design_variations.title}</li>
          <li className='mt-4'>{termsAndConditions?.color_and_design_variations.text}</li>
        </ul>

        <ul className='mt-6'>
          <li className='font-semibold'>{termsAndConditions?.disclaimer_of_information_discrepancies.title}</li>
          <li className='mt-4'>{termsAndConditions?.disclaimer_of_information_discrepancies.text}</li>
        </ul>

        <ul className=' mt-6 font-normal text-base'>
          <li className='font-semibold'>{termsAndConditions?.terms_of_use.title}</li>
          {
            termsAndConditions?.terms_of_use.points.map((item) => (
              <li key={item.number} className='flex mt-4 gap-2'><span>{item.number}.</span> {item.text}</li>
            ))
          }
        </ul>

      </Container>
    </section>
  )
}

export default TermsConditionBottom