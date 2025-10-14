import { Container } from '@/components';
import Layout from '@/components/layout/Layout';
import TermsConditionCompo from '@/components/termsConditionCompo';


const page = () => {
	return (
		<Layout>
			<Container>
				<TermsConditionCompo />
			</Container>
		</Layout>
	);
};

export default page;
