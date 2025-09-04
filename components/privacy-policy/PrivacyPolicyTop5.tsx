'use client'
import React, { useEffect } from 'react'
import { Flex, PrivacyPolicyCard } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'
import Aos from 'aos'

type Props = {}

const PrivacyPolicyTop5 = (props: Props) => {
  useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() // ensures it re-checks DOM
		}, [])
  return (
    <Flex data-aos="fade-up" className='flex-col-reverse lg:flex-row items-center font-primaryFont text-privacyPolicyMainColor'>
      <PrivacyPolicyCard privacyPolicyContent={privacyPolicies?.privacy_policy_section.point_3} iconColor='text-[#bfd2ff]' className='shadow-xl' />
      <img src="/locals/privacy-policy4.webp" alt="images" className='lg:h-[600px]'/>
    </Flex>
  )
}

export default PrivacyPolicyTop5