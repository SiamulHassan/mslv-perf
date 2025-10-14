import { AdminGuard, PageLayout } from '@/components'
import CmsBanner from '@/components/cmsBanner'
import React from 'react'

const page = () => {
  return (
    <AdminGuard>
      <PageLayout>
        <CmsBanner />
      </PageLayout>
    </AdminGuard>
  )
}

export default page