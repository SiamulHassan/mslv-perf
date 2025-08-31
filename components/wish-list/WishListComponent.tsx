import React from 'react'
import { WishListBottom, WishListTop } from '@/components/wish-list'

type Props = {}

const WishListComponent = (props: Props) => {
  return (
    <>
      <WishListTop />
      <WishListBottom />
    </>
  )
}

export default WishListComponent