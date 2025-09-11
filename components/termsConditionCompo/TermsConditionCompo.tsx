import React from 'react'
import { TermsConditionHead, OrderPolicy, PricingPolicy, DeliveryPolicy, ShippingPolicy, TermsConditionBottom } from '@/components/termsConditionCompo'
import getAll from '@/lib/ssr/getAll'
import { desc } from 'framer-motion/m'

const TermsConditionCompo = async () => {

  const termsConditionData = await getAll({ path: 'terms-conditions' })

  const termsConditionBottomData = {
    colorDesign: termsConditionData[0]?.colorDesignVariation,
    disclaimer: termsConditionData[0]?.disclaimer,
    termsOfUse: termsConditionData[0]?.termsOfUse
  }

  return (
    <>
      <TermsConditionHead termsConditionData={termsConditionData[0]?.welcomeText} />
      <OrderPolicy orderPolicyData={termsConditionData[0]?.orderPolicy} />
      <PricingPolicy pricingPolicyData={termsConditionData[0]?.pricingPolicy} />
      <DeliveryPolicy deliveryPolicyData={termsConditionData[0]?.deliveryPolicy} />
      <ShippingPolicy shippingPolicyData={termsConditionData[0]?.shippingPolicy} />
      <TermsConditionBottom termsConditionBottomData={termsConditionBottomData} />
    </>
  )
}

export default TermsConditionCompo