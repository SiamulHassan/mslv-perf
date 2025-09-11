import React from 'react';
import { Flex } from '@/components/reusables';
import parse from 'html-react-parser'

type Props = {
  cartIcon: string;
  cartIconBg: string;
  cartDescription: string;
};

const AboutCart = ({ cartIcon, cartIconBg, cartDescription }: Props) => {
  return (
    <Flex
      className='w-full lg:w-[250px] text-center flex-col items-center gap-8 p-6 bg-[#fff]'
      style={{ boxShadow: `5px 5px 20px ${cartIconBg}33` }}>

      <div className='rounded-full' style={{ backgroundColor: cartIconBg }}>
        <img src={cartIcon} alt="#" className='w-[50px] h-[50px] rounded-full opacity-50' />
      </div>
      <div className='text-aboutUsInfo'>
        {parse(cartDescription)}
      </div>
    </Flex>
  )
}

export default AboutCart;
