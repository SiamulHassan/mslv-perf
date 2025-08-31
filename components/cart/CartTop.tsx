import React from 'react'
import { Flex, SecondaryHead } from '@/components/reusables'
import Link from 'next/link'

type Props = {}

const shoppingCart = [
  {
    id: 1,
    name: 'Shopping Cart',
    linkTo: "/shopping-cart"
  },

  {
    id: 2,
    name: 'Checkout Details',
    linkTo: "/checkout-details"
  },

  {
    id: 3,
    name: 'Order Complete',
    linkTo: "/order-complete"
  },
]

const CartTop = (props: Props) => {

  return (
    <section className='py-10'>
      <SecondaryHead border={false} secondaryHead='Your Shopping Cart' />

      <Flex className='flex-wrap justify-center gap-5 mt-5'>
        {shoppingCart.map((item) => (
          <Link
            key={item.id}
            href={item.linkTo}
            className={`w-[200px] py-3 text-start border-b-2 ${item.id === 1 ? "border-black font-semibold" : "border-transparent text-gray-500"}`}>
            <span className={`px-3 py-1 mr-2 rounded-lg text-base ${item.id === 1 ? "bg-black text-white" : "bg-gray-400 text-gray-100"}`} >
              {item.id}
            </span>
            {item.name}
          </Link>
        ))}
      </Flex>
    </section>
  )
}

export default CartTop