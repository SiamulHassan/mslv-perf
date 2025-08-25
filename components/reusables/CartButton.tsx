import React from 'react'

type ButtonProps = {
  buttonName: string;
  onClick: () => void;
  buttonColor?: string;
}

const CartButton = ({ buttonName, onClick, buttonColor }: ButtonProps) => {
  return (
    <button onClick={onClick} className={`px-4 py-2 w-full font-primary font-medium text-base text-white rounded-xl duration-200 cursor-pointer ${buttonColor}`}>
      {buttonName}
    </button>
  )
}

export default CartButton