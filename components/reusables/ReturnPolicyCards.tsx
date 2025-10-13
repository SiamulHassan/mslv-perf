import React from 'react'
import { Flex } from '@/components/reusables';
import parse from 'html-react-parser'

type Props = {
  returnPolicyNumber: number;
  returnPolicyContent: string;
}


const ReturnPolicyCards = ({ returnPolicyNumber, returnPolicyContent }: Props) => {
  return (
    <div className='lg:w-[320px] font-primary bg-[#ffffff] p-6 shadow-[4px_4px_15px_#00000033] rounded-tl-3xl rounded-br-2xl border border-[#00000044]'>
      <Flex className='relative items-center justify-center w-10 h-10 rounded-full border-2 border-[#45b78c]  font-bold text-lg'>
        <Flex className='relative z-20 bg-[#45b78c] font-semibold text-base text-[#ffffff] border border-[#fff] w-[22px] h-[22px] rounded-sm justify-center items-center ml-[3px] mb-[3px]'>
          {returnPolicyNumber}
        </Flex>
        <span className='bg-[#45b78c] font-semibold text-base text-[#ffffff] w-5 h-5 rounded-bl-sm bottom-[50%] translate-y-[60%] translate-x-[-10%] absolute z-10' />
      </Flex>
      <p className='mt-4 font-normal text-lg text-returnPolicyInfoColor'>{parse(returnPolicyContent)}</p>
    </div>
  )
}

export default ReturnPolicyCards