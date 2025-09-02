"use client"
import React from 'react'
import { Flex, Forminput } from '@/components/reusables';

type Props = {}

const ShareIdeaForm = (props: Props) => {

  const [formData, setFormData] = React.useState({
    fullName: '',
    mobile: '',
    email: '',
    topicName : "",
    uploadFile : ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form className='sm:mt-5 font-primaryFont text-shareIdeaColor'>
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

      {/* topic name and upload file */}
      <Flex className='flex-col sm:flex-row sm:gap-10'>
        <Forminput
          labelText='Topic Name'
          type='text'
          name='topicName'
          value={formData.topicName}
          onChange={handleChange}
          placeholder=''
        />
        <Forminput
          labelText='Upload File'
          type='file'
          name='uploadFile'
          value={formData.uploadFile}
          onChange={handleChange}
          placeholder=''
        />
      </Flex>

      <div className='relative mt-15'>
        <label htmlFor="additionalNotes" className='absolute top-[-30px] left-1'>Share Your Idea <span className='text-red-500'> *</span> </label>
        <textarea id="additionalNotes" className='w-full h-[200px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300' />
      </div>

      <Flex className='justify-center my-5'>
        <button type='submit' className='px-8 py-1 bg-[#000] text-[#fff] rounded-full hover:bg-[#000000d0] cursor-pointer duration-200' >Send</button>
      </Flex>
    </form>
  )
}

export default ShareIdeaForm