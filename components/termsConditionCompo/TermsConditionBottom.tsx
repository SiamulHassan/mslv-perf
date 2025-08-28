import React from 'react'
import { Container } from '@/components/reusables'
import { termsAndConditions } from '@/app/api/fakeApi/termsCondition'

type Props = {}

const TermsConditionBottom = (props: Props) => {
  return (
    <section className='py-10 font-primary'>
      <Container>

        <ul className='text-[#000000da]'>
          <li className='font-semibold'>{termsAndConditions?.color_and_design_variations.title}</li>
          <li className='mt-4'>{termsAndConditions?.color_and_design_variations.text}</li>
        </ul>

        <ul className='text-[#000000da] mt-6'>
          <li className='font-semibold'>{termsAndConditions?.disclaimer_of_information_discrepancies.title}</li>
          <li className='mt-4'>{termsAndConditions?.disclaimer_of_information_discrepancies.text}</li>
        </ul>

        <ul className=' mt-6 font-primary font-normal text-base text-[#000000da]'>
          <li className='font-semibold'>{termsAndConditions?.terms_of_use.title}</li>
          {
            termsAndConditions?.terms_of_use.points.map((item) => (
              <li key={item.number} className='flex mt-4'><span>{item.number}.</span> {item.text}</li>
            ))
          }
        </ul>

      </Container>
    </section>
  )
}

export default TermsConditionBottom