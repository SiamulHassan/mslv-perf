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
    <section className='py-10 text-cartMainColor'>
      <SecondaryHead border={false} secondaryHead='Your Shopping Cart' />

      <Flex className='flex-wrap justify-center gap-5 mt-5'>
        {shoppingCart.map((item) => (
          <Link
            key={item.id}
            href={item.linkTo}
            className={`w-[200px] py-3 text-start border-b-2 text-cartSubSize ${item.id === 1 ? "border-black font-semibold" : "border-transparent opacity-70"}`}>
            <span className={`px-3 py-1 mr-2 rounded-lg  text-cartSubSize bg-black text-white ${item.id !== 1 && "opacity-50"}`} >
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