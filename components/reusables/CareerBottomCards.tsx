import React from 'react'

type Props = {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const CareerBottomCards = ({icon, title, description}: Props) => {
  return (
    <div className='w-[300px]'>
      <span>{icon}</span>
      <h5>{title}</h5>
      <p>{description}</p>
    </div>
  )
}

export default CareerBottomCards