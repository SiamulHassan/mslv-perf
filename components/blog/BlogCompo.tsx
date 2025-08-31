import React from 'react'
import { Container } from '@/components/reusables'
import { BlogGrid, BlogUp } from '@/components/blog'

type Props = {}

const BlogCompo = (props: Props) => {
  return (
    <Container>
      <BlogUp />
      <BlogGrid />
    </Container>
  )
}

export default BlogCompo