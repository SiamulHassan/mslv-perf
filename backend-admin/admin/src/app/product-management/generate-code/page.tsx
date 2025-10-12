import React from 'react';
import { AdminGuard, PageLayout, ProductCodeTable } from '@/components';

const page = () => {
    return (
        <AdminGuard>
            <PageLayout>
                <ProductCodeTable />
            </PageLayout>
        </AdminGuard>
    );
};

export default page;