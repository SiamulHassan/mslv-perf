export default function Subscription() {
	return (
		<div className='px-4'>
			<div className='flex justify-center'>
				{/* Wrapper with responsive width */}
				<div className='w-full max-w-xl md:max-w-3xl lg:max-w-4xl flex flex-col sm:flex-row'>
					{/* Input */}
					<input
						type='email'
						placeholder='Write your E-mail here'
						className='w-full sm:flex-1 text-center sm:text-left 
                             text-sm sm:text-base md:text-lg lg:text-xl 
                             px-4 py-2 md:py-2 
                             rounded-full sm:rounded-l-full sm:rounded-r-none 
                             bg-[#f0f0f0] text-[#dbdbdb] 
                             placeholder-gray-400 focus:outline-none'
					/>

					{/* Button */}
					<button
						className='mt-3 sm:mt-0 
                             w-full sm:w-auto 
                             px-6 md:px-10 lg:px-12 
                             py-3 md:py-3 
                             bg-[#ff004f] text-white 
                             text-sm sm:text-base md:text-lg lg:text-xl 
                             font-medium 
                             rounded-full sm:rounded-r-full sm:rounded-l-none 
                             hover:bg-pink-700 transition'
					>
						Subscribe
					</button>
				</div>
			</div>
		</div>
	);
}
