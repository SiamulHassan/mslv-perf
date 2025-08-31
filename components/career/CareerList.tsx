import { careerList } from '@/app/api/fakeApi/careerData'
import React from 'react'
import { SingleCareerCard } from '../reusables'

type Props = {}

const CareerList = (props: Props) => {
  return (
    <section className='py-10'>
      <h1 className='my-10 text-center text-4xl font-semibold font-primaryFont'>Are You Ready to <span className='text-career2ndColor'>Join Our Team</span></h1>

      {
        careerList?.map((items) => (
          <SingleCareerCard
            key={items.id}
            careerTitle={items.careerTitle}
            deadlineDate={items.deadlineDate}
            vacancies={items.vacancies} 
            applyLink={items.applyLink} />
        ))
      }
    </section>
  )
}

export default CareerList