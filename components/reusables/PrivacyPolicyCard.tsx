import React from 'react'
import { RiDoubleQuotesL } from "react-icons/ri";

type Props = {
  privacyPolicyContent: string;
  iconColor: string;
  className?: string;
}

const PrivacyPolicyCard = ({ privacyPolicyContent, iconColor, className }: Props) => {
  return (
    <div className={`px-10 py-8 w-full text-center rounded-3xl font-normal text-privacyPolicyMainColor  text-base bg-[#ffffff] ${className}`}>
      <RiDoubleQuotesL className={`mb-4 text-4xl ${iconColor}`} />
      {privacyPolicyContent}
    </div>
  )
}

export default PrivacyPolicyCard