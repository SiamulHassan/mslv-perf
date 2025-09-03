"use client"
import React, { useEffect } from 'react'
import { Flex, Forminput } from '@/components/reusables'
import Aos from 'aos'

type Props = {}

const ContactUsFrom = (props: Props) => {

  const [formData, setFormData] = React.useState({
    name: '',
    mobile: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() 
  }, [])

  return (
    <form data-aos="fade-left" className='w-full md:w-[600px] px-6 py-8 rounded-2xl shadow-[4px_4px_10px_#d765f388] bg-[#fff]'>
      <Forminput
        type='text'
        name='name'
        value={formData.name}
        onChange={handleChange}
        required
        placeholder='Name'
      />

      <Forminput
        type='number'
        name='mobile'
        value={formData.mobile}
        onChange={handleChange}
        required
        placeholder='Mobile Number'
      />

      <Forminput
        type='email'
        name='email'
        value={formData.email}
        onChange={handleChange}
        required
        placeholder='Email'
      />

      <div className='relative mt-5'>
        <textarea id="additionalNotes" placeholder='Message' className='w-full h-[200px] px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-2xl placeholder-gray-300' />
      </div>

      <Flex className='justify-center my-5'>
        <button type='submit' className='px-8 py-1 bg-[#000] text-[#fff] rounded-full hover:bg-[#000000d0] cursor-pointer duration-200' >Send</button>
      </Flex>
    </form>
  )
}

export default ContactUsFrom