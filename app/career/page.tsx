import CareerCompo from '@/components/career/CareerComponent';

import { Container } from '@/components/reusables';
import Layout from '@/components/layout/Layout';
import getAll from '@/lib/ssr/getAll';
// const {
// 		data: jobs,
// 		isFetching,
// 		isLoading,
// 		isError,
// 		error,
// 		refetch,
// 	} = useGetAllQuery({ path: 'jobs' });
const page = async () => {
	const careeerData = await getAll({ path: 'jobs' });
	console.log('career data::', careeerData);
	return (
		<Layout>
			<Container>
				<CareerCompo careerData={careeerData?.jobs}/>
			</Container>
		</Layout>
	);
};

export default page;
