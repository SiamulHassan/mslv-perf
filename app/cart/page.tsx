import { Container } from '@/components'
import CartComponent from '@/components/cart'
import Layout from '@/components/layout/Layout'
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <Container>
        <CartComponent />
      </Container>
    </Layout>
  )
}

export default page