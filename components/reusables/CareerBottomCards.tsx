import React from 'react'

type Props = {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const CareerBottomCards = ({icon, title, description}: Props) => {
  return (
    <div className='w-full lg:w-[300px]'>
      <span className='flex lg:justify-center text-career2ndColor text-3xl'>{icon}</span>
      <h5 className='font-semibold mt-2'>{title}</h5>
      <p className='mt-5 text-sm text-careerText2ndColor'>{description}</p>
    </div>
  )
}

export default CareerBottomCards