import { Container } from '@/components/reusables';
import {
	PrivacyPolicyBottom,
	PrivacyPolicyTop,
	PrivacyPolicyTop2,
	PrivacyPolicyTop3,
	PrivacyPolicyTop4,
	PrivacyPolicyTop5,
} from '@/components/privacy-policy';
import { useGetAllQuery } from '@/store/services/commonApi';
import getAll from '@/lib/ssr/getAll';

const PrivacyPolicy = ({ datas }: any) => {
	//  const { data: privacyData , isLoading} = useGetAllQuery({ path: 'privacy-policy' });
	// const policyContent = privacyData?.data?.[0] || {};

	// console.log('privacy policy data:', datas);

	return (
		<>
			<Container>
				<PrivacyPolicyTop data={datas}/>
				<PrivacyPolicyTop2 data={datas}/>
				<PrivacyPolicyTop3 data={datas}/>
				<PrivacyPolicyTop4 data={datas}/>
				<PrivacyPolicyTop5  data={datas}/>
			</Container>
			<PrivacyPolicyBottom data={datas}/>
		</>
	);
};

export default PrivacyPolicy;
