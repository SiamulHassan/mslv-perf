import React from 'react'
import { CareerBottom, CareerList, CareerTop } from '@/components/career'

type Props = {}

const CareerCompo = (props: Props) => {
  return (
    <>
      <CareerTop />
      <CareerList />
      <CareerBottom />
    </>
  )
}

export default CareerCompo