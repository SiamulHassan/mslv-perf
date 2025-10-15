import PrivacyPolicy from '@/components/privacy-policy'
import Layout from '@/components/layout/Layout'
import getAll from '@/lib/ssr/getAll';

const page = async () => {
  const data = await getAll({ path: 'privacy-policy' });
  const policyContent = data?.data?.[0] || {};
  return (
    <Layout>
      <PrivacyPolicy datas={policyContent} />
    </Layout>
  )
}

export default page