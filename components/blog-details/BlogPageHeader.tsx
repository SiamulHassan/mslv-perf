import { blogDetailsData } from '@/app/api/fakeApi/blogDetails'
import React from 'react'

const BlogPageHeader = () => {
  return (
    <h1 className='font-primary text-3xl font-bold text-start'>{blogDetailsData.title}</h1>
  )
}

export default BlogPageHeader