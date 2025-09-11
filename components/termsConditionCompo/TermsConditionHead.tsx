'use client'
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import Aos from 'aos'
import parse from 'html-react-parser'

type Props = {
  termsConditionData: any
}

const TermsConditionHead = ({ termsConditionData }: Props) => {

  useEffect(() => {
    Aos.init({
      duration: 300,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])

  return (
    <section className='bg-[#ffffff]'>
      <Container className='py-10'>
        <Flex data-aos="fade-up" className='flex-col lg:flex-row justify-center relative'>
          <img loading='lazy' src="/locals/TermCondition.webp" alt="Terms and Conditions" />
          <p className='lg:w-[330px] text-base text-termsConditionsMainColor lg:absolute mb-10 lg:mb-0 lg:bottom-50 lg:left-[18%]'>MSLV Fashion Terms of Service. <br /> Please read our terms carefully before placing an order to avoid any confusion.</p>
        </Flex>
        <div data-aos="fade-up" data-aos-delay="300" className='w-full lg:w-[740px] m-auto text-base text-termsConditionsSubColor'>
          {parse(termsConditionData)}
          </div>
      </Container>
    </section>
  )
}

export default TermsConditionHead