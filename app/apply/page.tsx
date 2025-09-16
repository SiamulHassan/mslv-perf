import { Container } from '@/components'
import ApplyComponent from '@/components/apply'
import Layout from '@/components/layout/Layout'
import React from 'react'

const page = () => {
  return (
    <Layout>
      <Container>
        <ApplyComponent />
      </Container>
    </Layout>
  )
}

export default page