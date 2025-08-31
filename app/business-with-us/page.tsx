import BusinessWithUsCompo from '@/components/business-with-us'
import React from 'react'
import Layout from '@/components/layout/Layout'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <BusinessWithUsCompo />
    </Layout>
  )
}

export default page