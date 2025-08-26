import Image from 'next/image';

const TopCatCard = ({ category }: any) => {
	return (
		<div className='w-24 h-24 sm:w-28 sm:h-28 md:w-24 md:h-24 rounded-md overflow-hidden shadow-sm bg-white cursor-pointer transition-transform hover:scale-105'>
			<Image
				src={category.image}
				alt={category.name}
				width={128}
				height={128}
				className='w-full h-full object-cover'
			/>
		</div>
	);
};

export default TopCatCard;
