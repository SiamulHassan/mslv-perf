import React from 'react'
import { Flex, PrivacyPolicyCard } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'

type Props = {}

const PrivacyPolicyTop2 = (props: Props) => {
  return (
    <Flex className='flex-col-reverse lg:flex-row items-center'>
      <PrivacyPolicyCard privacyPolicyContent={privacyPolicies.quoted_section} iconColor='text-[#0078d3]' className='shadow-[5px_5px_10px_#0078d366]' />
      <img src="/locals/17.1 Privacy & Policy.webp" alt="images" className='md:h-[500px]'/>
    </Flex>
  )
}

export default PrivacyPolicyTop2