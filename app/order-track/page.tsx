import { Container } from '@/components'
import Layout from '@/components/layout/Layout'
import OrderTrackCompo from '@/components/orderTrackCompo/OrderTrackCompo'
import React from 'react'

const page = () => {
  return (
    <Layout>
      <Container>
        <OrderTrackCompo />
      </Container>
    </Layout>
  )
}

export default page