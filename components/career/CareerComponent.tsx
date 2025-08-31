import React from 'react'
import { CareerBottom, CareerBottomCounter, CareerList, CareerTop } from '@/components/career'

type Props = {}

const CareerCompo = (props: Props) => {
  return (
    <>
      <CareerTop />
      <CareerList />
      <CareerBottom />
      <CareerBottomCounter />
    </>
  )
}

export default CareerCompo