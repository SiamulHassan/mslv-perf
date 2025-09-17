"use client"
import React, { useState } from 'react';
import { Forminput, Flex } from '@/components/reusables';
import Link from 'next/link';
import getAll from '@/lib/ssr/getAll';
import { Bounce, toast } from 'react-toastify';

const LoginCompo = () => {

  const [spiner, setSpiner] = useState(false)
  // ======== Form hook
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: ''
  });

  // ======== Form input 
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ======== Form submit 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await getAll({ path: 'auth/login', });
    if (res) {
      setTimeout(() => {
        setSpiner(false)
        toast.success('Sign Up Complete', {
          position: "top-right",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
      }, 1000);
    }
  };

  return (
    <Flex className="font-primaryFont w-full lg:w-[500px] m-auto p-10 bg-fullBosxColor my-20 flex-col justify-center rounded-3xl shadow-lg border border-boxStroke">

      <h1 className="text-3xl font-semibold text-center text-[#000000] mb-6">LOGIN</h1>

      {/* Tab Navigation */}
      <Flex className="mb-8 border border-[#00000033] rounded-xl font-primary font-normal text-xl overflow-hidden">
        <button className="py-2 w-full bg-gradient-to-r from-gradientFrom to-gradientTo rounded-r-xl text-[#ffffff]">Login</button>
        <Link href="/sign-up" className='py-2 w-full text-center'>Sign Up</Link>
      </Flex>

      <form onSubmit={handleSubmit}>
        <Forminput
          type="text"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleInputChange} />

        <Forminput
          type="number"
          name="phone"
          placeholder="Mobile No"
          value={formData.phone}
          onChange={handleInputChange} />

        <Forminput
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleInputChange}
        />

        <button className="my-8  font-normal text-red-300 hover:text-red-500 duration-300 cursor-pointer">
          Forgot password?
        </button>

        <button
          type="submit"
          disabled={spiner}
          className="mt-8 font-normal text-xl h-[50px] w-full bg-gradient-to-r hover:bg-gradient-to-l from-gradientFrom to-gradientTo text-[#ffffff] rounded-2xl cursor-pointer ">
          {
            spiner
              ? <span className='loader'/>
              : "Login"
          }
        </button>
      </form>
    </Flex>
  )
}

export default LoginCompo