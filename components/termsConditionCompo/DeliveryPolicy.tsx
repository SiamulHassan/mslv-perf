import React from 'react'
import { Container, Flex } from '@/components/reusables'
import { termsAndConditions } from '@/app/api/fakeApi/termsCondition'

type Props = {}

const DeliveryPolicy = (props: Props) => {
  return (
    <section className='py-6 font-primaryFont text-termsConditionsSubColor'>
      <Container>
        <Flex className=' flex-col md:flex-row items-center gap-10 justify-between'>
          <ul className='font-primary font-normal text-base px-10 md:px-20 py-8 bg-[#fff] rounded-4xl shadow-xl border border-[#ededed]'>
            <li>{termsAndConditions?.delivery_policy.title}</li>
            {
              termsAndConditions?.delivery_policy.points.map((item) => (
                <li key={item.number} className='flex mt-4 ml-4'><span>{item.number}.</span> {item.text}</li>
              ))
            }
          </ul>

          <div>
            <img loading='lazy' src="/locals/delivery-policy.webp" alt="terms and conditions" />
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default DeliveryPolicy