'use client'
import React, { useEffect } from 'react'
import { Container } from '@/components/reusables'
import { privacyPolicies } from '@/app/api/fakeApi/privacyPolicy'
import Aos from 'aos'

type Props = {}

const PrivacyPolicyBottom = (props: Props) => {

  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])
  return (
    <section data-aos="fade-up" className='bg-[#fff] py-20  mt-15 lg:mt-0 font-primaryFont text-privacyPolicyMainColor'>
      <Container>
        <ul>
          <li>{privacyPolicies?.privacy_policy_section.point_4}</li>

          <li className='mt-10'>{privacyPolicies?.privacy_policy_section.point_5}</li>

          <li className='my-10'>{privacyPolicies?.general_statement}</li>
        </ul>

        <ul>
          <li>{privacyPolicies.information_collected.title}</li>
          {
            privacyPolicies?.information_collected.items.map((item, index) => (
              <li key={index} className='mt-4 ml-20 list-disc'>{item}</li>
            ))
          }
        </ul>

        <ul className='my-10'>
          <li>{privacyPolicies.information_usage.title}</li>
          {
            privacyPolicies?.information_usage.items.map((item, index) => (
              <li key={index} className='mt-4 ml-20 list-disc'>{item}</li>
            ))
          }
        </ul>

        <ul>
          <li>{privacyPolicies.data_security.title}</li>
          <li>{privacyPolicies.data_security.description}</li>
          <li className='mt-10'>{privacyPolicies.third_parties.title}</li>
          <li>{privacyPolicies.third_parties.description}</li>
        </ul>
      </Container>
    </section>
  )
}

export default PrivacyPolicyBottom