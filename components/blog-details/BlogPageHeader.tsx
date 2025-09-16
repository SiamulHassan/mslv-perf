import React from 'react'

const BlogPageHeader = ({ title }: { title: any }) => {
  return (
    <h1 className='font-primary text-3xl font-bold text-center'>{title}</h1>
  )
}

export default BlogPageHeader