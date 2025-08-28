"use client"
import React, { useState } from 'react';
import {Forminput, Flex} from '@/components/reusables';
import Link from 'next/link';

type Props = {}

const LoginCompo = (props: Props) => {

  // ======== Form hook
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    <Flex className="w-full lg:w-[500px] m-auto p-10 bg-[#fff] my-40 flex-col justify-center rounded-3xl shadow-lg">

      <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">LOGIN</h1>

      {/* Tab Navigation */}
      <Flex className="mb-8 border border-[#00000033] rounded-xl font-primary font-normal text-xl overflow-hidden">
        <button className="py-2 w-full bg-gradient-to-r from-[#008f8e] to-[#00ccbe] rounded-r-xl text-[#ffffff]">Login</button>
        <Link href="/register" className='py-2 w-full text-center'>Sign Up</Link>
      </Flex>

      <form onSubmit={handleSubmit}>
        <Forminput
          type="text"
          name="email"
          placeholder="Email / Mobile No"
          value={formData.email}
          onChange={handleInputChange} />

        <Forminput
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleInputChange}
          className='mt-4'
        />

        <button className="my-8 font-primary font-normal text-red-300 hover:text-red-500 duration-300 cursor-pointer">
          Forgot password?
        </button>

        <button onClick={handleSubmit}
          className="font-primary font-normal text-xl py-2 w-full bg-gradient-to-r hover:bg-gradient-to-l from-[#008f8e] to-[#00ccbe] text-[#ffffff] rounded-2xl cursor-pointer">
          Login
        </button>
      </form>
    </Flex>
  )
}

export default LoginCompo