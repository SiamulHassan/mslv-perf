import React from 'react';
import { BulkOrderForm } from '@/components/bulk-order';
import { Container, SecondaryHead } from '@/components/reusables';

type Props = {};

const BulkOrderCompo = (props: Props) => {
	return (
		<section className='py-20 font-primaryFont'>
			<Container>
				<div className='bg-white rounded-2xl font-primary shadow-xl p-8 border border-[#ededed] max-w-[800px] mx-auto'>
					<SecondaryHead secondaryHead='Bulk Order' />

					<BulkOrderForm />
				</div>
			</Container>
		</section>
	);
};

export default BulkOrderCompo;
