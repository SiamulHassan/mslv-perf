import React from 'react'
import { Container } from '@/components/reusables'
import { PrivacyPolicyBottom, PrivacyPolicyTop, PrivacyPolicyTop2, PrivacyPolicyTop3, PrivacyPolicyTop4, PrivacyPolicyTop5 } from '@/components/privacy-policy'

type Props = {}

const PrivacyPolicy = (props: Props) => {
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