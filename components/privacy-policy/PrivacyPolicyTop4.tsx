import React from 'react'
import { PrivacyPolicyCard } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'

type Props = {}

const PrivacyPolicyTop4 = (props: Props) => {
  return (
    <PrivacyPolicyCard privacyPolicyContent={privacyPolicies?.privacy_policy_section.point_2} iconColor='text-[#fe766a]' className='shadow-xl mt-15 lg:mt-0' />
  )
}

export default PrivacyPolicyTop4