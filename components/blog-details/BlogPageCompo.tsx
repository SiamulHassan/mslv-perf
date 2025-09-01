
import React from 'react'
import BlogPageHeader from './BlogPageHeader'
import { Flex, Container, SocialLinks } from '@/components/reusables';
import BlogPageImage from './BlogPageImage'
import { blogDetailsData, socialLinks } from '@/app/api/fakeApi/blogDetails';

type Props = {}


const BlogPageCompo = (props: Props) => {
  return (
      <Container className='p-5 font-primaryFont font-normal text-blogDetailsMainColor lg:w-[900px] m-auto'>
        <BlogPageHeader />

        <Flex className='py-[40px] items-center gap-4 justify-center'>
          <p>Share Post :</p>
          <Flex className='items-center gap-3'>
            {
              socialLinks?.map((link) => (
                <SocialLinks key={link.id} icon={<link.icon />} link={link.link} />
              ))
            }
          </Flex>
        </Flex>

        <BlogPageImage img={blogDetailsData.img} alt={blogDetailsData.alt} />

        <p className='text-xl  whitespace-pre-line mt-20'>{blogDetailsData.content}</p>

        <p className='text-lg opacity-70 mt-10 mb-15'>{blogDetailsData.date}</p>
      </Container>
  )
}

export default BlogPageCompo