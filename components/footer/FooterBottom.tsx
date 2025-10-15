'use client';
import { footerShippings } from '@/app/api/fakeApi/footerData';
import { Flex } from '@/components/reusables';
import { useGetAllQuery } from '@/store/services/commonApi';
import { RiFacebookCircleFill } from 'react-icons/ri';
import { FaYoutube, FaTiktok, FaLinkedin, FaInstagram } from 'react-icons/fa';

const FooterBottom = () => {
	const { data, isFetching } = useGetAllQuery({ path: 'websettings' });

	// ✅ Make a mutable copy before sorting (to avoid RTK freeze)
	const latestSetting = data?.settings?.length
		? [...data.settings].sort(
				(a, b) =>
					new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
		  )[0]
		: null;

	// console.log('Latest social settings:', latestSetting);

	// ✅ Build icons directly from backend data
	const icons = [
		{ Icon: RiFacebookCircleFill, link: latestSetting?.facebook },
		{ Icon: FaYoutube, link: latestSetting?.youtube },
		{ Icon: FaTiktok, link: latestSetting?.tiktok },
		{ Icon: FaLinkedin, link: latestSetting?.linkedin },
		{ Icon: FaInstagram, link: latestSetting?.instagram },
	].filter(item => item.link && item.link.trim() !== '');

	if (isFetching) {
		return <div className='text-gray-400 text-sm'>Loading footer...</div>;
	}

	return (
		<div className='flex flex-col md:flex-row justify-evenly items-start lg:items-center gap-4 py-4 text-gray-400 text-sm'>
			{/* 🚚 Shipping Section */}
			<div className='flex flex-col items-start gap-1'>
				<span className='font-semibold text-white'>Shipping System:</span>
				<Flex className='gap-3 items-stretch lg:ml-4'>
					{footerShippings.map(src => (
						<a key={src.id} href={src.link} className='bg-[#fff]'>
							<img
								loading='lazy'
								referrerPolicy='no-referrer'
								src={src.img}
								alt='shipping'
								className='w-[60px] h-[40px] px-1 object-contain'
							/>
						</a>
					))}
				</Flex>
			</div>

			{/* 💳 Payment Methods */}
			<Flex className='flex-col items-start gap-2'>
				<span className='font-semibold text-white'>Payment Method:</span>
				<Flex className='flex-wrap gap-2'>
					{[
						'/locals/bkash.png',
						'/locals/nagad.svg',
						'/locals/rocket.png',
						'/locals/ddbl.webp',
						'/locals/visa-logo.png',
					].map((src, i) => (
						<div
							key={i}
							className='bg-white w-[60px] h-[35px] px-2 flex justify-center items-center'
						>
							<img
								src={src}
								alt='payment'
								className='w-full h-full object-contain'
							/>
						</div>
					))}
				</Flex>
			</Flex>

			{/* 🌐 Social Links */}
			<div className='flex flex-col items-start gap-2'>
				<span className='font-semibold text-white'>Our Social Links:</span>
				<Flex className='flex-wrap items-center gap-3'>
					{icons.length > 0 ? (
						icons.map((item, index) => {
							// ✅ Ensure proper URL for opening (not relative)
							const openUrl =
								item.link?.startsWith('http://') ||
								item.link?.startsWith('https://')
									? item.link
									: `https://${item.link}`;

							return (
								<a
									href={openUrl}
									key={index}
									target='_blank'
									rel='noopener noreferrer'
									title={`Raw link: ${item.link}`} // tooltip shows backend value
									className='rounded-sm border border-[#ffffff] text-xl text-[#fff] p-1 hover:text-teal-400 transition-colors'
								>
									<item.Icon />
								</a>
							);
						})
					) : (
						<p className='text-gray-500 text-sm'>No social links added</p>
					)}
				</Flex>
			</div>
		</div>
	);
};

export default FooterBottom;
