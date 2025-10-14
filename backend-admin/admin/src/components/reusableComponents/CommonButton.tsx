import React from 'react'

type Props = {
  btn_Name: string;
}

const CommonButton = ({ btn_Name }: Props) => {
  return (
    <button className={`px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 hover:w-[250px] w-[150px] text-xl font-normal cursor-pointer rounded-lg`}>{btn_Name}</button>
  )
}

export default CommonButton