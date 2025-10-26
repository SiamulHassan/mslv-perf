'use client'
import  { useEffect } from 'react'
import { Flex, PrivacyPolicyCard } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'
import Aos from 'aos'
import parse from 'html-react-parser'
const PrivacyPolicyTop2 = ({data}:any) => {

  useEffect(() => {
			Aos.init({
				duration: 700,
				once: true,
			})
			Aos.refresh() // ensures it re-checks DOM
		}, [])

  return (
    <Flex data-aos="fade-up" className='flex-col-reverse lg:flex-row items-center font-primaryFont text-privacyPolicyMainColor'>
      <PrivacyPolicyCard privacyPolicyContent={parse(data?.storeInfoLabel)} iconColor='text-[#0078d3]' className='shadow-[5px_5px_10px_#0078d366]' />
      <img src="/locals/privacy-policy2.webp" alt="images" className='md:h-[500px]'/>
    </Flex>
  )
}

export default PrivacyPolicyTop2