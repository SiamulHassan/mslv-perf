import React from 'react';
import Image from 'next/image';
import { ReadMore } from './buttons';

interface BlogCardProps {
    image: string;
    title: string;
    date: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ image, title, date }) => {
    return (
        <div className='bg-white overflow-hidden border border-gray-100'>
            <div className='relative w-full h-96'>
                <Image
                    src={image}
                    alt={title}
                    layout='fill'
                    objectFit='cover'
                />
            </div>
            <div className='p-4 space-y-2'>
                <h3 className='font-semibold text-gray-800 text-sm line-clamp-1 leading-snug'>
                    {title}
                </h3>
                <p className='text-sm text-gray-500'>{date}</p>
                <ReadMore url={`blog/ik343`}>Read More</ReadMore>
            </div>
        </div>
    );
};

export default BlogCard;