import { Container } from '@/components'
import HowToOrderComponent from '@/components/how-to-order'
import Layout from '@/components/layout/Layout'
import React from 'react'

const page = () => {
  return (
    <Layout>
      <Container>
        <HowToOrderComponent />
      </Container>
    </Layout>
  )
}

export default page