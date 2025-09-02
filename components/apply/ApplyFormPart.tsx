'use client'
import React from 'react'
import { Flex, Forminput } from '@/components/reusables'

type Props = {}

const ApplyFormPart = (props: Props) => {

  const [formData, setFormData] = React.useState({
    name: '',
    mobile: '',
    email: '',
    expectedSalary: '',
    uploadCV: null as File | null,
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form className='w-full lg:w-fit p-5 lg:px-10 rounded-2xl shadow-2xl bg-[#fff]'>
      <Forminput
        labelText='Name'
        type='text'
        name='name'
        value={formData.name}
        onChange={handleChange}
        placeholder='Enter your full name'
      />

      <Forminput
        labelText='Mobile'
        type='number'
        name='mobile'
        value={formData.mobile}
        onChange={handleChange}
        placeholder='01 222 333 444'
      />

      <Forminput
        labelText='Expected Salary'
        type='number'
        name='expqectedSalary'
        value={formData.expectedSalary}
        onChange={handleChange}
        placeholder='100,000'
      />

      <Forminput
        labelText='Upload CV/File'
        type='file'
        name='uploadCV'
        onChange={handleChange}
        placeholder='Upload your file'
      />

      <div className='mt-10'>
        <label htmlFor="additionalNotes" className='text-sm font-semibold text-[#000000ab] pl-2'>Message</label>
        <textarea id="message" placeholder='Enter your message' className='w-full h-[200px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300' />
      </div>

      <Flex className='justify-center my-5'>
        <button type='submit' className='px-8 py-1 bg-[#000] text-[#fff] rounded-full hover:bg-[#000000d0] cursor-pointer duration-200' >Send</button>
      </Flex>
    </form>
  )
}

export default ApplyFormPart