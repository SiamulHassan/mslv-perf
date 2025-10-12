import { AdminGuard, FaqComponent, PageLayout } from '@/components';

const page = () => {
	return (
		<AdminGuard>
			<PageLayout>
				<FaqComponent />
			</PageLayout>
		</AdminGuard>
	);
};

export default page;
