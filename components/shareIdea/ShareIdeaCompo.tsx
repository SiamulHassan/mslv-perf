import React from 'react';
import { Container, SecondaryHead } from '@/components/reusables';
import ShareIdeaForm from '@/components/shareIdea/ShareIdeaFrom';

type Props = {};

const ShareIdeaCompo = (props: Props) => {
	return (
		<section className='py-20'>
			<Container>
				<div className='bg-white rounded-2xl font-primary shadow-xl p-8 border border-[#ededed] max-w-[800px] mx-auto'>
					<SecondaryHead secondaryHead='Share Your Idea' />

					<ShareIdeaForm />
				</div>
			</Container>
		</section>
	);
};

export default ShareIdeaCompo;
