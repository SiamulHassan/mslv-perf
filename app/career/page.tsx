import CareerCompo from '@/components/career/CareerComponent'

import { Container } from '@/components/reusables'
import Layout from '@/components/layout/Layout'

const page = () => {
  return (
    <Layout>
      <Container>
        <CareerCompo />
      </Container>
    </Layout>
  )
}

export default page