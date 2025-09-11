import React from 'react'
import { ReturnPolicyTopSec, ReturnConditionSec, ReturnPolicyCardSec, ReturnPolicyMoreInfo } from '@/components/return-policy'
import { Container } from '@/components/reusables'
import getAll from '@/lib/ssr/getAll'

const ReturnPolicy = async () => {

  const refundPolicyData = await getAll({ path: 'refund-policy' });

  const refundPolicyCartData = [
    refundPolicyData[0]?.cardTextOne,
    refundPolicyData[0]?.cardTextTwo,
    refundPolicyData[0]?.cardTextThree,
  ]

  const refundPolicyMoreInfo = {
    refundPolicy: refundPolicyData[0]?.refundPolicy,
    howToExchange: refundPolicyData[0]?.howToExchange,
    note: refundPolicyData[0]?.note,
    notEligible: refundPolicyData[0]?.notEligible
  }

  return (
    <>
      <ReturnPolicyTopSec refundfPolicyData={refundPolicyData[0].refundPolicyText} />

      <Container>
        <ReturnPolicyCardSec refundPolicyCartData={refundPolicyCartData} />
      </Container>

      <ReturnConditionSec returnCondition={refundPolicyData[0].exchangeCondition} />

      <Container>
        <ReturnPolicyMoreInfo refundPolicyMoreInfo={refundPolicyMoreInfo} />
      </Container>
    </>
  )
}

export default ReturnPolicy