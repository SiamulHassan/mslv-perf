import React from 'react'
import { HowToOrderTop, HowToOrderBottom } from '@/components/how-to-order'

type Props = {}

const HowToOrderComponent = (props: Props) => {
  return (
    <>
      <HowToOrderTop />
      <HowToOrderBottom />
    </>
  )
}

export default HowToOrderComponent