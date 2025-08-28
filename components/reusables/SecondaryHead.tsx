import React from 'react'

type Props = {
  secondaryHead: string;
  className?: string;
}

const SecondaryHead = ({ secondaryHead, className }: Props) => {
  return (
    <h4 className={`text-4xl font-bold text-center pb-4 border-b-2 border-[#ededed] ${className}`}>{secondaryHead}</h4>
  )
}

export default SecondaryHead