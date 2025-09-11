'use client'
import React, { useEffect } from 'react'
import { Container } from '@/components/reusables'
import Aos from 'aos'
import parse from 'html-react-parser'

type Props = {
  termsConditionBottomData: any
}

const TermsConditionBottom = ({ termsConditionBottomData }: Props) => {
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
          <li className='font-semibold'>Color and Design Variations:</li>
          <li className='mt-4'>{parse(termsConditionBottomData.colorDesign)}</li>
        </ul>

        <ul className='mt-6'>
          <li className='font-semibold'>Disclaimer of Information Discrepancies:</li>
          <li className='mt-4'>{parse(termsConditionBottomData.disclaimer)}</li>
        </ul>

        <ul className=' mt-6 font-normal text-base'>
          <li className='font-semibold'>Terms of Use:</li>
          {
            termsConditionBottomData.termsOfUse?.map((item: any, i: number) => (
              <li key={i} className='flex mt-4 gap-2'>
                <span>{i + 1 + '.'}</span>
                {parse(item)}
              </li>
            ))
          }
        </ul>

      </Container>
    </section>
  )
}

export default TermsConditionBottom