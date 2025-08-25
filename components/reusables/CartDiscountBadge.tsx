import React from 'react'

type Props = {
  discount: number;
}

const CartDiscountBadge = ({ discount }: Props) => {
  return (
    <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
      -{discount}%
    </span>
  )
}

export default CartDiscountBadge