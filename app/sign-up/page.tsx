import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import RegisterCompo from '@/components/registerCompo';


const page = () => {
	return (
		<Layout>
			<Container>
				<RegisterCompo />
			</Container>
		</Layout>
	);
};

export default page;
