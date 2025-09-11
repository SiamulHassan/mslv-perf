'use client'
import React, { useEffect } from 'react'
import { Container } from '@/components/reusables'
import Aos from 'aos'
import parse from 'html-react-parser'

type Props = {
  returnCondition: any;
}

const ReturnConditionSec = ({ returnCondition }: Props) => {
  useEffect(() => {
    Aos.init({
      duration: 400,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])
  return (
    <section data-aos="fade-up" className='py-16 bg-[#45b78c]'>
      <Container className='font-primary text-[#ffffff]'>
        <h2 className='font-semibold text-2xl'>Return Conditions:</h2>
        <ul className='ml-20 list-disc'>
          {
            returnCondition?.map((condition: any, i: number) => (
              <li className=' py-1 text-base tracking-wide text-[#ffffffd0]' key={i}>{parse(condition)}</li>
            ))
          }
        </ul>
      </Container>
    </section>
  )
}

export default ReturnConditionSec