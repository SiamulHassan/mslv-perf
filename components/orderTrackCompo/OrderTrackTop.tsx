'use client';
import Link from 'next/link';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { Forminput } from '@/components/reusables';

type Props = {
	form: { orderId: string; phone: string };
	setForm: React.Dispatch<
		React.SetStateAction<{ orderId: string; phone: string }>
	>;
	onSubmit: (e: React.FormEvent) => void;
};

const OrderTrackTop = ({ setForm, form, onSubmit }: Props) => {
	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;
		setForm(prev => ({ ...prev, [name]: value }));
	};

	return (
		<section className='pt-10 lg:w-[850px] m-auto font-primaryFont'>
			<Link
				href='#'
				className='font-semibold text-3xl flex items-center gap-0 text-orderTrackMainColor'
			>
				<RiArrowLeftSLine className='text-5xl text-orderTrackSubColor' />
				Track Your Order
			</Link>

			<form
				onSubmit={onSubmit}
				className='mt-5 flex flex-col gap-5 lg:px-30 p-10 bg-[#fff] rounded-3xl shadow-3xl'
			>
				<Forminput
					type='text'
					name='orderId'
					value={form.orderId}
					placeholder='Enter Order ID'
					onChange={handleChange}
					className='border-2 border-[#00000088] placeholder:text-orderTrackSubColor'
				/>
				<Forminput
					type='text'
					name='phone'
					value={form.phone}
					placeholder='Enter Phone Number'
					onChange={handleChange}
					className='border-2 border-[#00000088] placeholder:text-orderTrackSubColor'
				/>

				<div className='flex justify-center'>
					<button
						type='submit'
						className='px-10 py-1 bg-[#000] text-[#fff] text-xl rounded-full hover:bg-[#000000d0] cursor-pointer duration-200'
					>
						Submit
					</button>
				</div>
			</form>
		</section>
	);
};

export default OrderTrackTop;

/////////////// v2
// 'use client';
// import Link from 'next/link';
// import { RiArrowLeftSLine } from 'react-icons/ri';
// import { Forminput } from '@/components/reusables';

// type Props = {
// 	form: { orderId: string , phone: string};
// 	setForm: React.Dispatch<React.SetStateAction<{ orderId: string }>>;
// 	onSubmit: (e: React.FormEvent) => void;
// };

// const OrderTrackTop = ({ setForm, form, onSubmit }: Props) => {
// 	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// 		const { name, value } = e.target;
// 		setForm(prev => ({ ...prev, [name]: value }));
// 	};

// 	return (
// 		<section className='pt-10 lg:w-[850px] m-auto font-primaryFont'>
// 			<Link
// 				href='#'
// 				className='font-semibold text-3xl flex items-center gap-0 text-orderTrackMainColor'
// 			>
// 				<RiArrowLeftSLine className='text-5xl text-orderTrackSubColor' />
// 				Track Your Order
// 			</Link>

// 			<form
// 				onSubmit={onSubmit}
// 				className='mt-5 flex flex-col gap-5 lg:px-30 p-10 bg-[#fff] rounded-3xl shadow-3xl'
// 			>
// 				<Forminput
// 					type='text'
// 					name='orderId'
// 					value={form.orderId}
// 					placeholder='Enter Order ID'
// 					onChange={handleChange}
// 					className='border-2 border-[#00000088] placeholder:text-orderTrackSubColor'
// 				/>
// 				<Forminput
// 					type='text'
// 					name='phone'
// 					value={form.phone}
// 					placeholder='Enter Phone Number'
// 					onChange={handleChange}
// 					className='border-2 border-[#00000088] placeholder:text-orderTrackSubColor'
// 				/>

// 				<div className='flex justify-center'>
// 					<button
// 						type='submit'
// 						className='px-10 py-1 bg-[#000] text-[#fff] text-xl rounded-full hover:bg-[#000000d0] cursor-pointer duration-200'
// 					>
// 						Submit
// 					</button>
// 				</div>
// 			</form>
// 		</section>
// 	);
// };

// export default OrderTrackTop;

// "use client"
// import Link from 'next/link';
// import React from 'react';
// import { RiArrowLeftSLine } from "react-icons/ri";
// import { Forminput } from '@/components/reusables';

// type Props = {
//   form: { trackingNumber: string; phone: string };
//   setForm: React.Dispatch<React.SetStateAction<{ trackingNumber: string; phone: string }>>;
//   onSubmit: (e: React.FormEvent) => void;
// };

// const OrderTrackTop = ({ setForm, form, onSubmit }: Props) => {
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   return (
//     <section className='pt-10 lg:w-[850px] m-auto font-primaryFont'>
//       <Link href="#" className='font-semibold text-3xl flex items-center gap-0 text-orderTrackMainColor'>
//         <RiArrowLeftSLine className='text-5xl text-orderTrackSubColor' />
//         Product Code
//       </Link>

//       <form
//         onSubmit={onSubmit}
//         className='mt-5 flex flex-col gap-5 lg:px-30 p-10 bg-[#fff] rounded-3xl shadow-3xl'>
//         <Forminput
//           type='number'
//           name='trackingNumber'
//           value={form.trackingNumber}
//           placeholder='Tracking Number'
//           onChange={handleChange}
//           className='rounded-none! border-2 border-[#00000088] placeholder:text-orderTrackSubColor'
//         />

//         <Forminput
//           type='number'
//           name='phone'
//           value={form.phone}
//           placeholder='Mobile Number'
//           onChange={handleChange}
//           className='rounded-none! border-2 border-[#00000088] placeholder:text-orderTrackSubColor'
//         />

//         <div className='flex justify-center'>
//           <button type='submit' className='px-10 py-1 bg-[#000] text-[#fff] text-xl rounded-full hover:bg-[#000000d0] cursor-pointer duration-200' >Submit</button>
//         </div>
//       </form>
//     </section>
//   )
// }

// export default OrderTrackTop
