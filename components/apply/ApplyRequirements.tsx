import { applyCurculler } from '@/app/api/fakeApi/applyCurculler'
import React from 'react'

type Props = {}

const ApplyRequirements = (props: Props) => {
  return (
    <div className='mt-10 p-5 border-2 border-[#00000033] rounded-2xl text-applyMain'>
      <ul className='border-b-2 border-[#00000033] p-4'>
        <li className='font-semibold text-lg'>Requirements</li>
        {
          applyCurculler?.requirements.map((requirement, index) => <li key={index} className='mt-4 list-disc ml-4 lg:ml-10 text-[12px]'>{requirement}</li>)
        }
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Key Qualifications:</li>
        {
          applyCurculler?.key_qualifications.map((requirement, index) => <li key={index} className='mt-4 list-disc ml-4 lg:ml-10 text-[12px]'>{requirement}</li>)
        }
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Responsibilities & Context:</li>
        <li className='ml-4 lg:ml-10'>
          {
            applyCurculler.responsibilities_context
          }
        </li>
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Job Responsibilities:</li>
        {
          applyCurculler?.job_responsibilities.map((requirement, index) => <li key={index} className='mt-4 list-disc ml-4 lg:ml-10 text-[12px]'>{requirement}</li>)
        }
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Additional Requirements:</li>
        {
          applyCurculler?.additional_requirements.map((requirement, index) => <li key={index} className='mt-4 list-disc ml-4 lg:ml-10 text-[12px]'>{requirement}</li>)
        }
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Compensation & Other Benefits:</li>
        {
          applyCurculler?.compensation_and_benefits.map((requirement, index) => <li key={index} className='mt-4 list-disc ml-4 lg:ml-10 text-[12px]'>{requirement}</li>)
        }
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Employment Status:</li>
        <li className='text-[12px]'>{applyCurculler.employment_status}</li>
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Job Location:</li>
        <li className='text-[12px]'>{applyCurculler.job_location}</li>
      </ul>

      <ul className='p-2 lg:p-4'>
        <li className='font-semibold text-lg'>Email:</li>
        <li className='text-[12px]'>{applyCurculler.email}</li>
      </ul>
    </div>
  )
}

export default ApplyRequirements