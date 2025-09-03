import React from 'react'
import { Container, Flex } from '@/components/reusables'
import { termsAndConditions } from '@/app/api/fakeApi/termsCondition'


type Props = {}

const PricingPolicy = (props: Props) => {
  return (
    <section className='bg-[#ffffff] py-6 font-primaryFont text-termsConditionsSubColor'>
      <Container>
        <Flex className='flex-col-reverse md:flex-row items-center justify-between gap-10'>
          <div>
            <img loading='lazy' src="/locals/pricing-policy.webp" alt="terms and conditions" className='' />
          </div>

          <ul className='w-fit font-primary font-normal text-base p-10 bg-[#fff] rounded-4xl shadow-xl border border-[#ededed]'>
            <li>{termsAndConditions?.pricing_policy.title}</li>
            {
              termsAndConditions?.pricing_policy.points.map((item) => (
                <li key={item.number} className='flex gap-2 mt-4 ml-4'><span>{item.number}.</span> {item.text}</li>
              ))
            }
          </ul>
        </Flex>
      </Container>
    </section>
  )
}

export default PricingPolicy