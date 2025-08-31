import PrivacyPolicy from '@/components/privacy-policy'
import React from 'react'
import Layout from '@/components/layout/Layout'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <PrivacyPolicy />
    </Layout>
  )
}

export default page