import AboutUsCompo from '@/components/about-us'
import React from 'react'
import Layout from '@/components/layout/Layout'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <AboutUsCompo />
    </Layout>
  )
}

export default page