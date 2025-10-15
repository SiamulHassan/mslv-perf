'use client';
import { Flex, SecondaryHead } from '@/components/reusables';

type Props = {
	howToOrderVideo: string;
};

const HowToOrderTop = ({ howToOrderVideo }: Props) => {
	// 🧹 Clean iframe URL (remove <p> tags and HTML entities)
	const cleanedUrl = howToOrderVideo
		?.replace(/<\/?p>/g, '') // remove <p> and </p>
		?.replace(/&amp;/g, '&') // decode &
		?.trim();

	// console.log('✅ Cleaned video URL:', cleanedUrl);

	return (
		<section className='py-20'>
			<SecondaryHead secondaryHead='How To Order' />

			<Flex className='flex-col lg:flex-row items-start justify-between px-6 lg:px-60 gap-10'>
				<p className='text-base text-gray-700'>
					Learn how to order by watching this short video tutorial.
				</p>

				{/* 🎬 Video Embed */}
				<iframe
					src={cleanedUrl}
					title='How to Order Video'
					frameBorder='0'
					allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
					referrerPolicy='strict-origin-when-cross-origin'
					allowFullScreen
					className='mt-0 lg:w-[600px] lg:h-[400px] w-full h-[250px] rounded-md shadow-md'
				></iframe>
			</Flex>
		</section>
	);
};

export default HowToOrderTop;

// import { Flex, SecondaryHead } from '@/components/reusables'

// type Props = {
//   howToOrderVideo: string;
// }

// const HowToOrderTop = ({ howToOrderVideo }: Props) => {
//   console.log('link y:',howToOrderVideo)
//   return (
//     <section className='py-20 '>
//       <SecondaryHead secondaryHead='How To Order' />

//       <Flex className='items-end justify-between px-60'>
//         <p>
//           How to Order learn by the video
//         </p>
//         <iframe
//           src={howToOrderVideo}
//           title="YouTube video player"
//           frameBorder="0"
//           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//           referrerPolicy="strict-origin-when-cross-origin"
//           className=' mt-10 lg:w-[600px] lg:h-[400px]'></iframe>
//       </Flex>
//     </section>
//   )
// }

// export default HowToOrderTop
