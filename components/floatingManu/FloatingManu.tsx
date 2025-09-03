"use client"
import React, { useState } from 'react'
import { FaFacebookMessenger, FaWhatsapp, FaPhoneAlt, FaTimes } from "react-icons/fa";
import { LuPlus } from "react-icons/lu";

type Props = {}

const FloatingManu = (props: Props) => {

  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-10 right-10 flex flex-col items-center gap-3">
      {/* Extra buttons (show only when open) */}
      {open && (
        <div className="flex flex-col gap-3 transition-all duration-200">
          <button className="p-3 rounded-full bg-[#0084FF] flex items-center justify-center shadow-lg text-white cursor-pointer">
            <FaFacebookMessenger className='text-lg lg:text-3xl'/>
          </button>
          <button className="p-3 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg text-white cursor-pointer">
            <FaWhatsapp className='text-lg lg:text-3xl'/>
          </button>
        </div>
      )}

      {/* Main profile button */}
      <button
        onClick={() => setOpen(!open)}
        className="p-3 text-[#f7f7f7] rounded-full shadow-xl bg-gradient-to-br from-teal-400 to-teal-800 cursor-pointer">
        <LuPlus className='text-lg lg:text-4xl '/>
      </button>
    </div>
  )
}

export default FloatingManu