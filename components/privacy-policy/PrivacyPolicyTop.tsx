import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'
import React from 'react'
import { Flex } from '@/components/reusables'

type Props = {}

const PrivacyPolicyTop = (props: Props) => {
  return (
    <section className='my-20 p-10 lg:p-20 bg-[#ffffff] rounded-4xl shadow-2xl'>
      <Flex className='flex-col lg:flex-row items-center gap-14'>
        <div>
          <h1 className='font-semibold font-xl text-[#000000be]'>{privacyPolicies.title}</h1>
          <p className='mt-15'>{privacyPolicies.main_content}</p>
        </div>

          <img src="/locals/17. Privacy & Policy.webp" alt="image" className='lg:w-[600px] lg:h-[300px]'/>
      </Flex>
    </section>
  )
}

export default PrivacyPolicyTop