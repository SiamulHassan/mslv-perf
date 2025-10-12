import { AdminGuard, PageLayout } from '@/components'
import HowToOrderComponents from '@/components/how-to-order'
import React from 'react'

const page = () => {
  return (
    <AdminGuard>
      <PageLayout>
        <HowToOrderComponents />
      </PageLayout>
    </AdminGuard>
  )
}

export default page