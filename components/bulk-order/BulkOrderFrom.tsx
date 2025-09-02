"use client"
import React from 'react'
import { Flex, Forminput } from '@/components/reusables';

type Props = {}

const BulkOrderForm = (props: Props) => {
  const [formData, setFormData] = React.useState({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    productName: '',
    quantity: "",
    fabricType: '',
    fabricGSM: '',
    fabricColor: '',
    timeFrame: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form className='sm:mt-30 text-colorBlack'>
      <Flex className='flex-col sm:flex-row sm:gap-10'>
        <Forminput
          labelText='Full Name'
          type='text'
          name='fullName'
          value={formData.fullName}
          onChange={handleChange}
          required
          placeholder=''
        />
        <Forminput
          labelText='Mobile'
          type='number'
          name='mobile'
          value={formData.mobile}
          onChange={handleChange}
          required
          placeholder=''
        />
      </Flex>

      {/* email */}
        <Forminput
          labelText='Email'
          type='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          placeholder=''
        />

      {/* address */}
        <Forminput
          labelText='Address'
          type='text'
          name='address'
          value={formData.address}
          onChange={handleChange}
          required
          placeholder=''
        />

      {/* product name/code and qty */}
      <Flex className='flex-col sm:flex-row sm:gap-10'>
        <Forminput
          labelText='Product Name/Code'
          type='text'
          name='productName'
          value={formData.productName}
          onChange={handleChange}
          required
          placeholder=''
        />
        <Forminput
          labelText='Product QTY'
          type='number'
          name='quantity'
          value={formData.quantity}
          onChange={handleChange}
          required
          placeholder=''
        />
      </Flex>

      {/* fabric type & fabric gsm */}
      <Flex className='flex-col sm:flex-row sm:gap-10'>
        <Forminput
          labelText='Fabric Type'
          type='text'
          name='fabricType'
          value={formData.fabricType}
          onChange={handleChange}
          placeholder=''
        />
        <Forminput
          labelText='Fabric GSM'
          type='number'
          name='fabricGSM'
          value={formData.fabricGSM}
          onChange={handleChange}
          placeholder=''
        />
      </Flex>

      {/* fabric color and time frame */}
      <Flex className='flex-col sm:flex-row sm:gap-10'>
        <Forminput
          labelText='Fabric Color'
          type='text'
          name='fabricColor'
          value={formData.fabricColor}
          onChange={handleChange}
          placeholder=''
        />
        <Forminput
          labelText='Time Frame'
          type='text'
          name='timeFrame'
          value={formData.timeFrame}
          onChange={handleChange}
          placeholder=''
        />
      </Flex>

      <div className='relative mt-15'>
        <label htmlFor="additionalNotes" className='absolute top-[-30px] left-1'>Notes</label>
        <textarea id="additionalNotes" className='w-full h-[200px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300' />
      </div>

      <Flex className='justify-center my-5'>
        <button type='submit' className='px-8 py-1 bg-[#000] text-[#fff] rounded-full hover:bg-[#000000d0] cursor-pointer duration-200' >Send</button>
      </Flex>
    </form>
  )
}

export default BulkOrderForm