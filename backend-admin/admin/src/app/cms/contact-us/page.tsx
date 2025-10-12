import { AdminGuard, PageLayout } from '@/components'
import ContactUsComponent from '@/components/contact-us'
import React from 'react'

const page = () => {
  return (
    <AdminGuard>
      <PageLayout>
        <ContactUsComponent />
      </PageLayout>
    </AdminGuard>
  )
}

export default page