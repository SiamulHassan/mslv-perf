import BlogCompo from '@/components/blog'
import Layout from '@/components/layout/Layout'
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <BlogCompo />
    </Layout>
  )
}

export default page