"use client"
import React, { useState } from 'react'
import { Flex, Forminput } from "@/components/reusables"
import { FaFacebook } from 'react-icons/fa'
import { TfiEmail } from "react-icons/tfi";
import Link from 'next/link'

type Props = {}

const RegisterCompo = (props: Props) => {

  // ======== Form hook
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  // ======== Form input 
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ======== Form submit 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login submitted:', formData);
  };

  return (
    <Flex className="font-primaryFont w-full lg:w-[500px] m-auto p-10 bg-fullBosxColor my-40 flex-col justify-center border border-boxStroke rounded-3xl shadow-lg">

      <h1 className="text-3xl font-semibold text-center text-[#000000] mb-6">Sign Up</h1>

      {/* Tab Navigation */}
      <Flex className="mb-8 border border-[#00000033] rounded-xl font-primary font-normal text-xl overflow-hidden">
          <Link href="/login" className='py-2 w-full text-center text-[#000000]'>Login</Link>
        <button className="py-2 w-full bg-gradient-to-r from-gradientFrom to-gradientTo text-white font-normal rounded-l-xl">Sign Up</button>
      </Flex>

      <form onSubmit={handleSubmit}>
        <Forminput
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleInputChange} />

        <Forminput
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleInputChange}
          className='mt-5'
        />

        <Forminput
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleInputChange}
          className='mt-5'
        />

        <Forminput
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          className='mt-5'
        />

        <button onClick={handleSubmit}
          className="mt-8 font-normal text-xl py-2 w-full bg-gradient-to-r hover:bg-gradient-to-l from-gradientFrom to-gradientTo text-[#ffffff] rounded-2xl cursor-pointer">
          Sign Up
        </button>

        <Flex className='mt-4 justify-center items-center gap-3'>
          <p className="font-normal text-sm text-signUpwith">
            Sign up with
          </p>
          <button className="border-2 border-signUpwith rounded-sm p-1 opacity-50">
            <FaFacebook className='text-xl text-signUpwith' />
          </button>
          <button className="border-2 border-signUpwith rounded-sm p-1 opacity-50">
            <TfiEmail className='text-xl text-signUpwith' />
          </button>
        </Flex>
      </form>
    </Flex>
  )
}

export default RegisterCompo