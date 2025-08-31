import React from 'react'

type imgProps = {
  img: string;
  alt: string;
}

const BlogPageImage = (props: imgProps) => {
  return (
    <img loading='lazy' src={props.img} alt={props.alt} className='w-[400px] h-[400px] bg-gray-300 m-auto'  />
  )
}

export default BlogPageImage