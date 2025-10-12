import { AdminGuard, PageLayout } from "@/components"
import { UserManagementTop } from "@/components/user-management"


const UserManagementlayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AdminGuard>
      <PageLayout>
        <UserManagementTop />
        {children}
      </PageLayout>
    </AdminGuard>
  )
}

export default UserManagementlayout