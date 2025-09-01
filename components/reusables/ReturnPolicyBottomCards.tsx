import React from 'react'
import { Flex } from '@/components/reusables'

type Props = {
  returnPolicyTitle: string
  returnPolicyDetails: Array<{ text: string }>
}

const ReturnPolicyBottomCards = ({ returnPolicyTitle, returnPolicyDetails }: Props) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-[#00000025] font-primary text-returnPolicyInfoColor">
      <h2 className="text-lg font-semibold">
        {returnPolicyTitle}
      </h2>
      <ul>
        {
          returnPolicyDetails.map((item, index) => (
            <li key={index} className="list-disc ml-10">
              {item.text}
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default ReturnPolicyBottomCards