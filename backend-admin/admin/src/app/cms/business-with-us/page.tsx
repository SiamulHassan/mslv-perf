import { AdminGuard, PageLayout } from '@/components'
import BusinessWithUsComponents from '@/components/business-with-us'
import React from 'react'

const page = () => {
  return (
    <AdminGuard>
      <PageLayout>
        <BusinessWithUsComponents />
      </PageLayout>
    </AdminGuard>
  )
}

export default page