import React from 'react'
import parse from 'html-react-parser'

type Props = {
  returnPolicyTitle: string
  returnPolicyDetails: Array<any>
}

const ReturnPolicyBottomCards = ({ returnPolicyTitle, returnPolicyDetails }: Props) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-[#00000025] font-primary text-returnPolicyInfoColor">
      <h2 className="text-lg font-semibold">
        {returnPolicyTitle}
      </h2>
      <ul>
        {
          returnPolicyDetails?.map((item: any, i: number) => (
            <li key={i} className="list-disc ml-10">
              {parse(item)}
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default ReturnPolicyBottomCards