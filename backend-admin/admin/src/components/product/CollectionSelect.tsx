'use client';
import React from 'react';

type Collection = {
	value: string;
	name: string;
};

type Props = {
	collectionData: Collection[];
	selectedCollection: string;
	setSelectedCollection: (value: string) => void;
	onClick?: any;
};

const CollectionSelect: React.FC<Props> = ({
	collectionData,
	selectedCollection,
	setSelectedCollection,
	onClick,
}) => {
	return (
		<div className='absolute top-0 left-0 w-[400px] p-4 rounded-md bg-box shadow-2xl'>
			<select
				value={selectedCollection}
				onChange={e => setSelectedCollection(e.target.value)}
				className='w-full p-2 rounded border border-black'
			>
				<option value=''>Select collection</option>
				{collectionData?.map((collection: any) => (
					<option key={collection.id} value={collection.id}>
						{collection.name}
					</option>
				))}
			</select>

			<button
				onClick={onClick}
				className='bg-commonBtnBg hover:bg-commonBtnBgHover mt-4 text-box px-3 md:px-4 py-1 md:py-2 rounded-md text-xs md:text-base flex items-center gap-2 cursor-pointer'
			>
				Add To Collection
			</button>
		</div>
	);
};

export default CollectionSelect;
