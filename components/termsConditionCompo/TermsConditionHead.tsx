import React from 'react'
import { Container, Flex } from '@/components/reusables'
import { termsAndConditions } from '@/app/api/fakeApi/termsCondition'


type Props = {}

const TermsConditionHead = (props: Props) => {
  return (
    <section className='bg-[#ffffff]'>
      <Container className='py-10'>
        <Flex className='flex-col lg:flex-row justify-center relative'>
          <img loading='lazy' src="/locals/TermCondition.webp" alt="Terms and Conditions" />
          <p className='lg:w-[330px] text-base text-termsConditionsMainColor lg:absolute mb-10 lg:mb-0 lg:bottom-50 lg:left-[18%]'>MSLV Fashion Terms of Service. <br /> Please read our terms carefully before placing an order to avoid any confusion.</p>
        </Flex>
        <p className='w-full lg:w-[740px] m-auto text-base text-termsConditionsSubColor'>{termsAndConditions?.welcome_message}</p>
      </Container>
    </section>
  )
}

export default TermsConditionHead