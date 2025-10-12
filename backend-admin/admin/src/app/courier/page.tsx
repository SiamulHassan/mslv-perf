"use client";

import { AdminGuard, CourierComponent, PageLayout } from "@/components";

const page = () => {
	return (
		<AdminGuard>
			<PageLayout>
				<CourierComponent />
			</PageLayout>
		</AdminGuard>
	);
};

export default page;
