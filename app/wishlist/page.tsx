import { Container } from '@/components'
import Layout from '@/components/layout/Layout'
import WishListComponent from '@/components/wish-list/WishListComponent'
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <Layout>
      <Container>
        <WishListComponent />
      </Container>
    </Layout>
  )
}

export default page