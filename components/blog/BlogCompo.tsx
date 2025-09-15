import React from 'react'
import { Container } from '@/components/reusables'
import { BlogGrid, BlogUp } from '@/components/blog'

const BlogCompo = () => {
  return (
    <Container>
      <BlogUp />
      <BlogGrid />
    </Container>
  )
}

export default BlogCompo