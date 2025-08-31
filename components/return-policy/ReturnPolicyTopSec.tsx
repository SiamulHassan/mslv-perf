import React from 'react'
import { Container, Flex } from '@/components/reusables'
import { TbRepeat } from "react-icons/tb";
import { returnPolicyHead } from '@/app/api/fakeApi/returnPolicy';

type Props = {}

const ReturnPolicyTopSec = (props: Props) => {
  return (
    <Flex className='bg-[#ffffff] py-8'>
      <Container className='flex justify-between items-start gap-2'>
        <div className='mt-10'>
          <Flex className='text-[#000000c7] items-center gap-3'>
            <TbRepeat className='text-3xl p-1 border-2 rounded-sm' />
            <h2 className='font-primary text-3xl font-normal '>
              {returnPolicyHead.head}
            </h2>
          </Flex>
          <p className='font-primary font-normal text-2xl text-[#00000099] mt-12 ml-10 w-[550px] text-end'>
            {returnPolicyHead.info}
          </p>
        </div>
        <img loading='lazy' src="/locals/18. Refund & Return Policy.webp" alt="refund image" className='lg:w-[600px]' />
      </Container>
    </Flex>
  )
}

export default ReturnPolicyTopSec