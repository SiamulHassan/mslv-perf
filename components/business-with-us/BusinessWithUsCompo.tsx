import React from 'react'
import { BusinessWithUsBottom, BusinessWithUsMid, BusinessWithUsTop } from '@/components/business-with-us'

type Props = {}

const BusinessWithUsCompo = (props: Props) => {
  return (
    <>
      <BusinessWithUsTop />
      <BusinessWithUsMid />
      <BusinessWithUsBottom />
    </>
  )
}

export default BusinessWithUsCompo