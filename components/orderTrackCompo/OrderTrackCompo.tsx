'use client';
import React, { useState } from 'react';
import { OrderTrackBottom, OrderTrackTop } from '@/components/orderTrackCompo';
import { useGetAllQuery } from '@/store/services/commonApi';

const OrderTrackCompo = () => {
  const { data: orderTrack } = useGetAllQuery({ path: 'orders' })

  const [form, setForm] = useState({
    trackingNumber: '',
    phone: ""
  })

  const [orderData , setOrderData] = useState();

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const trackedProduct = orderTrack?.orders?.doc.find((product: any) => product.trackingNumber === form.trackingNumber);
    if (trackedProduct) {
      const phoneMatch = trackedProduct.address.phone === form.phone;
      if(phoneMatch) {
        setOrderData(trackedProduct)
      }
      if (!phoneMatch) {
        // console.log("Product not found:");
      }
    }
  };
  
  return (
    <>
      <OrderTrackTop setForm={setForm} form={form} onSubmit={handleSubmit} />
      <OrderTrackBottom orderData={orderData}/>
    </>
  )
}

export default OrderTrackCompo