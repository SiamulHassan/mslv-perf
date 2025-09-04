'use client'
import React, { useEffect } from 'react'
import { PrivacyPolicyCard } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'
import Aos from 'aos'

type Props = {}

const PrivacyPolicyTop4 = (props: Props) => {
  useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() // ensures it re-checks DOM
		}, [])
  return (
    <PrivacyPolicyCard data-aos="fade-up" privacyPolicyContent={privacyPolicies?.privacy_policy_section.point_2} iconColor='text-[#fe766a]' className='shadow-xl mt-15 lg:mt-0' />
  )
}

export default PrivacyPolicyTop4