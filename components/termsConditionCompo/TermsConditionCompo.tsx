import React from 'react'
import { TermsConditionHead, OrderPolicy, PricingPolicy, DeliveryPolicy, ShippingPolicy, TermsConditionBottom } from '@/components/termsConditionCompo'

type Props = {}

const TermsConditionCompo = (props: Props) => {
  return (
    <>
      <TermsConditionHead />
      <OrderPolicy />
      <PricingPolicy />
      <DeliveryPolicy />
      <ShippingPolicy />
      <TermsConditionBottom />
    </>
  )
}

export default TermsConditionCompo