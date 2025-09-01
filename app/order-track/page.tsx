import { Container } from '@/components'
import Layout from '@/components/layout/Layout'
import OrderTrackCompo from '@/components/orderTrackCompo/OrderTrackCompo'
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <Container>
        <OrderTrackCompo />
      </Container>
    </Layout>
  )
}

export default page