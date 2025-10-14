export default function MeasurementsSection() {
	return (
		<div className='space-y-3'>
			<div className='space-y-3'>
				<label className='block text-sm text-primaryTextColor'>Weight</label>
				<input
					type='text'
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2'
				/>
			</div>
			<div className='space-y-3'>
				<label className='block text-sm text-primaryTextColor'>Width</label>
				<input
					type='text'
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2'
				/>
			</div>
			<div className='space-y-3'>
				<label className='block text-sm text-primaryTextColor'>Height</label>
				<input
					type='text'
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2'
				/>
			</div>
			<div className='space-y-3'>
				<label className='block text-sm text-primaryTextColor'>Length</label>
				<input
					type='text'
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2'
				/>
			</div>
			<div className='space-y-3'>
				<label className='block text-sm text-primaryTextColor'>Shipping Class</label>
				<input
					type='text'
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2'
				/>
			</div>
			<div className='space-y-3'>
				<label className='block text-sm text-primaryTextColor'>Tags</label>
				<input
					type='text'
					className='w-full border-2 border-commonBorderColor rounded-lg  p-2'
				/>
			</div>
		</div>
	);
}
