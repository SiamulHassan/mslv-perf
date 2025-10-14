import { CheckOutPage, Container } from '@/components';
import Layout from '@/components/layout/Layout';


const page = () => {
	return (
		<Layout>
			<div className='pt-12 pb-18'>
				<Container>
					<CheckOutPage />
				</Container>
			</div>
		</Layout>
	);
};

export default page;
