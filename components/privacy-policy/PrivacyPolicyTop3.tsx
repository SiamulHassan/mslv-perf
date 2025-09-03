import React from 'react'
import { Flex, PrivacyPolicyCard } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'

type Props = {}

const PrivacyPolicyTop3 = (props: Props) => {
  return (
    <Flex className='flex-col lg:flex-row items-center mt-10 lg:mt-0 font-primaryFont text-privacyPolicyMainColor'>
      <img src="/locals/privacy-policy3.webp" alt="images" className='lg:h-[500px]'/>
      <PrivacyPolicyCard 
      privacyPolicyContent={privacyPolicies?.privacy_policy_section.point_1} 
      iconColor='text-[#bfd2ff]' 
      className='shadow-xl' />
    </Flex>
  )
}

export default PrivacyPolicyTop3