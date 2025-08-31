import React from 'react'
import { ReturnPolicyTopSec, ReturnConditionSec, ReturnPolicyCardSec, ReturnPolicyMoreInfo } from '@/components/return-policy'
import { Container } from '@/components/reusables'

type Props = {}

const ReturnPolicy = (props: Props) => {
  return (
    <>
      <ReturnPolicyTopSec />

      <Container>
        <ReturnPolicyCardSec />
      </Container>

      <ReturnConditionSec />

      <Container>
        <ReturnPolicyMoreInfo />
      </Container>
    </>
  )
}

export default ReturnPolicy