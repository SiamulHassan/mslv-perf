import { AdminGuard, PageLayout } from '@/components'
import AboutUsComponent from '@/components/about-us'
import React from 'react'

const page = () => {
  return (
    <AdminGuard>
      <PageLayout>
        <AboutUsComponent />
      </PageLayout>
    </AdminGuard>
  )
}

export default page