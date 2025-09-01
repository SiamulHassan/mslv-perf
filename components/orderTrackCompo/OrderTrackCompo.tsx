import React from 'react';
import { OrderTrackBottom, OrderTrackTop } from '@/components/orderTrackCompo';

type Props = {}

const OrderTrackCompo = (props: Props) => {
  return (
    <>
      <OrderTrackTop />
      <OrderTrackBottom />
    </>
  )
}

export default OrderTrackCompo