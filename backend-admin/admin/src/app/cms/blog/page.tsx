import { AdminGuard, PageLayout } from '@/components'
import BlogComponent from '@/components/blog'
import React from 'react'
// pull mb14
const page = () => {
  return (
    <AdminGuard>
      <PageLayout>
        <BlogComponent />
      </PageLayout>
    </AdminGuard>
  )
}

export default page