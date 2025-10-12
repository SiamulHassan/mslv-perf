import React from 'react';

const PrimaryInput = ({ value, onChange, placeholder }: any) => {
	return (
		<input
			type='text'
			value={value}
			onChange={onChange}
			className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
			placeholder={placeholder}
		/>
	);
};

export default PrimaryInput;
