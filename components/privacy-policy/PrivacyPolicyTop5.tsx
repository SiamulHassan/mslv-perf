import React from 'react'
import { Flex, PrivacyPolicyCard } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'

type Props = {}

const PrivacyPolicyTop5 = (props: Props) => {
  return (
    <Flex className='flex-col-reverse lg:flex-row items-center'>
      <PrivacyPolicyCard privacyPolicyContent={privacyPolicies?.privacy_policy_section.point_3} iconColor='text-[#bfd2ff]' className='shadow-xl' />
      <img src="/locals/17.3 Privacy & Policy.webp" alt="images" className='lg:h-[600px]'/>
    </Flex>
  )
}

export default PrivacyPolicyTop5