import React from 'react'

type socialProps = {
  icon: React.ReactNode;
  link: string;
}

const SocialLinks = ({icon, link}: socialProps) => {
  return (
    <a className='border border-[#000] text-lg rounded-sm w-[25px] h-[25px] flex items-center justify-center' href={link}>{icon}</a>
  )
}

export default SocialLinks