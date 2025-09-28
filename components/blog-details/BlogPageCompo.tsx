import React from 'react'
import BlogPageHeader from './BlogPageHeader'
import { Flex, Container, SocialLinks } from '@/components/reusables';
import BlogPageImage from './BlogPageImage'
import { blogDetailsData, socialLinks } from '@/app/api/fakeApi/blogDetails';
import getAll from '@/lib/ssr/getAll';
import parse from 'html-react-parser';

type Props = {
  params: any;
}

const BlogPageCompo = async ({ params }: Props) => {
  
  const blogData = await getAll({ path: 'blogs', page: params.id });
// console.log('blogData', blogData);
  const mainData = blogData.find((item: any) => item.id === params.id);

  const blogImg = mainData?.image.replace(/<\/?p>/g, "");

  return (
    <Container className='p-5 py-20 font-primaryFont font-normal text-blogDetailsMainColor lg:w-[900px] m-auto'>
      <BlogPageHeader title={parse(mainData?.title)}/>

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

      <BlogPageImage img={blogImg} alt={mainData?.title} />

      <p className='text-xl  whitespace-pre-line mt-20'>{parse(mainData?.content)}</p>

      <p className='text-lg opacity-70 mt-10 mb-15'>{mainData?.createdAt.split('T')[0]}</p>
    </Container>
  )
}

export default BlogPageCompo