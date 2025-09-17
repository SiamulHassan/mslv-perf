import { Container } from '@/components'
import Layout from '@/components/layout/Layout'
import ProfileCompo from '@/components/profile'
import React from 'react'

const page = () => {
  return (
    <Layout>
      <Container>
        <ProfileCompo />
      </Container>
    </Layout>
  )
}

export default page
