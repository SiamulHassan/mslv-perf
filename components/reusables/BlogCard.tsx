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
                <h3 className='font-semibold text-blogMain text-sm line-clamp-1 leading-snug'>
                    {title}
                </h3>
                <p className='text-sm text-blogSecond'>{date}</p>
                <button className='mt-2 inline-block border border-gray-300 rounded-full px-4 py-1 text-sm text-gray-700 hover:bg-gray-100 transition-all'>
                    Read more
                </button>
            </div>
        </div>
    );
};

export default BlogCard;