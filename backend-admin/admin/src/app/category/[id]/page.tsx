import { AdminGuard, PageLayout } from '@/components';
const page = () => {
	return (
		<AdminGuard>
			<PageLayout>
				<p>df</p>
				{/* <CategoryModal id={params?.id} isOpen={true} /> */}
			</PageLayout>
		</AdminGuard>
	);
};

export default page;
