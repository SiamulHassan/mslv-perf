'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { PrimaryText } from '../reusables';
import { MoveRight } from 'lucide-react';

const GetSlug = () => {
	const pathname = usePathname();

	// Split path and filter out empty strings
	const segments = pathname.split('/').filter(Boolean);

	// Convert slug-like text into readable format
	const formatText = (text: string) =>
		text
			.replace(/-/g, ' ') // replace - with space
			.replace(/\b\w/g, char => char.toUpperCase()); // capitalize first letters

	return (
		<nav className='bg-primaryText w-max px-4 py-2 text-white'>
			<ol className='flex items-center space-x-2'>
				{segments.map((segment, index) => {
					const href = '/' + segments.slice(0, index + 1).join('/');
					const isLast = index === segments.length - 1;

					// ✅ If it's the last segment, split into slug
					let text = segment;
					if (isLast && segment.includes('_')) {
						const [slugPart, idPart] = segment.split('_');
						text = slugPart;
					}

					return (
						<li key={href} className='flex items-center'>
							{!isLast ? (
								<Link href={href}>
									<PrimaryText className='text-white font-normal'>
										{formatText(text)}
									</PrimaryText>
								</Link>
							) : (
								<PrimaryText className='text-white font-normal'>
									{formatText(text)} {/* ✅ Only render slug, not id */}
								</PrimaryText>
							)}

							{!isLast && (
								<span className='mx-2'>
									<MoveRight />
								</span>
							)}
						</li>
					);
				})}
			</ol>
		</nav>
	);
};

export default GetSlug;

// 'use client';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import React from 'react';
// import { PrimaryText } from '../reusables';
// import { MoveRight } from 'lucide-react';

// const GetSlug = () => {
// 	const pathname = usePathname();

// 	// Split path and filter out empty strings
// 	const segments = pathname.split('/').filter(Boolean);

// 	// Convert slug-like text into readable format
// 	const formatText = (text: string) =>
// 		text
// 			.replace(/-/g, ' ') // replace - with space
// 			.replace(/\b\w/g, char => char.toUpperCase()); // capitalize first letters
// 	return (
// 		<nav className={`bg-primaryText w-max px-4 py-2 text-white`}>
// 			<ol className='flex items-center space-x-2'>
// 				{segments.map((segment, index) => {
// 					const href = '/' + segments.slice(0, index + 1).join('/'); // build href
// 					const isLast = index === segments.length - 1;

// 					return (
// 						<li key={href} className='flex items-center'>
// 							{!isLast ? (
// 								<Link href={href}>
// 									<PrimaryText className='text-white font-normal'>
// 										{formatText(segment)}
// 									</PrimaryText>
// 								</Link>
// 							) : (
// 								<PrimaryText className='text-white font-normal'>
// 									{formatText(segment)}
// 								</PrimaryText>
// 							)}

// 							{!isLast && (
// 								<span className='mx-2'>
// 									<MoveRight />
// 								</span>
// 							)}
// 						</li>
// 					);
// 				})}
// 			</ol>
// 		</nav>
// 	);
// };

// export default GetSlug;

// ////////// link version
// {
// 	/* <nav className="text-gray-600 text-sm">
//       <ol className="flex items-center space-x-2">
//         {segments.map((segment, index) => {
//           const href = "/" + segments.slice(0, index + 1).join("/"); // build href
//           const isLast = index === segments.length - 1;

//           return (
//             <li key={href} className="flex items-center">
//               {!isLast ? (
//                 <Link href={href} className="hover:text-black">
//                   {formatText(segment)}
//                 </Link>
//               ) : (
//                 <span className="font-medium text-black">
//                   {formatText(segment)}
//                 </span>
//               )}

//               {!isLast && <span className="mx-2">→</span>}
//             </li>
//           );
//         })}
//       </ol>
//     </nav> */
// }
