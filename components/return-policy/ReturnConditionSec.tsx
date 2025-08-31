import React from 'react'
import { Container } from '@/components/reusables'
import { returnCondition } from '@/app/api/fakeApi/returnPolicy'

type Props = {}

const ReturnConditionSec = (props: Props) => {
  return (
    <section className='py-16 bg-[#45b78c]'>
      <Container className='font-primary text-[#ffffff]'>
        <h2 className='font-semibold text-2xl'>{returnCondition.conditionHeader}</h2>
        <ul className='ml-20 list-disc'>
          {
            returnCondition?.conditions.map((condition) => (
              <li className=' py-1 text-base tracking-wide text-[#ffffffd0]' key={condition.id}>{condition.rule}</li>
            ))
          }
        </ul>
      </Container>
    </section>
  )
}

export default ReturnConditionSec