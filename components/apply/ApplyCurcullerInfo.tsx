import { applyCurcullerSummery } from '@/app/api/fakeApi/applyCurculler'
import React from 'react'
import { Flex } from '@/components/reusables'
import { ApplyRequirements } from '@/components/apply'

type Props = {}

const ApplyCurcullerInfo = (props: Props) => {
  return (
    <section className='p-10 rounded-2xl shadow-2xl bg-[#fff] font-primaryFont lg:w-[600px] xl:w-[1000px]'>
      <h1 className='text-3xl font-semibold text-applyMain'>Asst.Manager? Deputy Manager</h1>
      <p className='text-lg text-applyMain'>Accounts Shipping Line NVOCC Related</p>

      <div className='p-5 mt-10 bg-[#f0f0f0] border-2 border-[#00000033] rounded-2xl'>
        <h3 className='font-semibold text-2xl text-applyMain'>Summary</h3>

        <Flex className='flex-col lg:flex-row items-center justify-between mt-8 text-[12px] text-applyMain'>
          <ul className='w-[200px] text-start pl-4'>
            <li>Vacancy: {applyCurcullerSummery.vacancy}</li>
            <li>Experince: {applyCurcullerSummery.experince}</li>
          </ul>

          <ul className='w-[200px] text-start pl-4'>
            <li>Location: {applyCurcullerSummery.location}</li>
            <li>Published: {applyCurcullerSummery.published}</li>
          </ul>

          <ul className='w-[200px] text-start pl-4'>
            <li>Minimum Salary {applyCurcullerSummery.minmumSelary}</li>
          </ul>
        </Flex>
      </div>

      <ApplyRequirements />
    </section>
  )
}

export default ApplyCurcullerInfo