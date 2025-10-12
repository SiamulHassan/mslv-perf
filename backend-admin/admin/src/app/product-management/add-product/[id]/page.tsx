'use client';
import { AdminProductPage } from '@/components';
import { useParams } from 'next/navigation';
import React from 'react';

const page = () => {
	const params = useParams();

	const { id } = params;

	return <AdminProductPage id={id} />;
};

export default page;
