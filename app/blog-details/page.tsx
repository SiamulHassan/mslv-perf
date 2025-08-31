import BlogPageCompo from '@/components/blog-details'
import React from 'react'
import Layout from '@/components/layout/Layout'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <BlogPageCompo />
    </Layout>
  )
}

export default page