import React from 'react'
import { CartBottom, CartTop } from '@/components/cart'

type Props = {}

const CartComponent = (props: Props) => {
  return (
    <>
      <CartTop />
      <CartBottom />
    </>
  )
}

export default CartComponent