import React from 'react'
import { Container } from '@/components/reusables'
import { PrivacyPolicyBottom, PrivacyPolicyTop, PrivacyPolicyTop2, PrivacyPolicyTop3, PrivacyPolicyTop4, PrivacyPolicyTop5 } from '@/components/privacy-policy'

const PrivacyPolicy = () => {
  return (
    <>
      <Container>
        <PrivacyPolicyTop />
        <PrivacyPolicyTop2 />
        <PrivacyPolicyTop3 />
        <PrivacyPolicyTop4 />
        <PrivacyPolicyTop5 />
      </Container>
        <PrivacyPolicyBottom />
    </>
  )
}

export default PrivacyPolicy