import React from 'react'
import { AllOrders } from '@/components/cart'

type Props = {}

const CartBottom = (props: Props) => {
  return (
    <section className='mt-10 font-primaryFont'>

      <p className='font-semibold text-lg text-[#000]'>Your Cart</p>

      <AllOrders />
    </section>
  )
}

export default CartBottom