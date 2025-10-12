// src/components/ui/table/Table.tsx
'use client';
import React from 'react';

// Wrapper
export const Table = ({ children }: { children: React.ReactNode }) => (
	<div className='rounded-2xl border border-commonBorderColor overflow-x-auto'>
		<table className='w-full min-w-[700px] text-base text-left'>
			{children}
		</table>
	</div>
);

// Head wrapper
export const TableHead = ({ children }: { children: React.ReactNode }) => (
	<thead className='bg-background text-lg text-gray-500 font-extralight'>
		{children}
	</thead>
);

// Body wrapper
export const TableBody = ({ children }: { children: React.ReactNode }) => (
	<tbody className='text-gray-600'>{children}</tbody>
);

// Row
export const TableRow = ({
	children,
	className = '',
}: {
	children: React.ReactNode;
	className?: string;
}) => <tr className={`border-b border-commonBorderColor ${className}`}>{children}</tr>;

// Header cell
export const TableHeader = ({
	children,
	className = '',
	onClick,
}: {
	children: React.ReactNode;
	className?: string;
	onClick?: any;
}) => <th className={`py-2 md:py-3 px-2 ${className}`} onClick={onClick}>{children}</th>;

// Data cell
export const TableCell = ({
	children,
	className = '',
	onClick,
}: {
	children: React.ReactNode;
	className?: string;
	onClick?: any;
}) => <td className={`p-2 ${className}`} onClick={onClick}>{children}</td>;
