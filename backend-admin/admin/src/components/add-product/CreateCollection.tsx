import { XCircle } from 'lucide-react';
import React from 'react';
import { PrimaryInput } from '../reusableComponents';
// build
const CreateCollection = ({
	isCollectionOpen,
	setIsCollectionOpen,
	collections,
	setCollections,
	handleCreateCollection,
}: any) => {
	return (
		<>
			{isCollectionOpen && (
				<div className='fixed top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[450px] h-auto bg-box rounded-md bg-opacity-50 z-50 p-4 shadow-lg'>
					<XCircle
						size={20}
						className='text-primaryTextColor cursor-pointer ml-auto'
						onClick={() => setIsCollectionOpen(!isCollectionOpen)}
					/>
					<div className='p-4 md:p-5 flex flex-col gap-4 h-full'>
						<div>
							<label className='block text-sm font-medium text-primaryTextColor mb-1'>
								Product Name
							</label>
							<PrimaryInput
								value={collections?.name}
								onChange={e =>
									setCollections(prev => ({
										...prev,
										name: e.target.value,
									}))
								}
								placeholder='Enter product name'
							/>
						</div>
						<div className='flex-1 flex flex-col'>
							<label className='block text-sm font-medium text-primaryTextColor mb-1'>
								Product Description
							</label>
							<textarea
								value={collections?.description}
								onChange={e =>
									setCollections(prev => ({
										...prev,
										description: e.target.value,
									}))
								}
								className='w-full border-2 border-gray-200 rounded-lg p-2 text-primaryTextColor'
								placeholder='Enter Description'
							/>
						</div>
						{/* button */}
						<button
							className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-2 py-2 rounded-sm cursor-pointer'
							onClick={handleCreateCollection}
						>
							Add Collection
						</button>
					</div>
				</div>
			)}
		</>
	);
};

export default CreateCollection;
