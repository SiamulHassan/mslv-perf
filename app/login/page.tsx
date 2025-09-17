import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import LoginCompo from '@/components/login';

const page = () => {
	return (
		<Layout>
			<Container>
				<LoginCompo />
			</Container>
		</Layout>
	);
};

export default page;
