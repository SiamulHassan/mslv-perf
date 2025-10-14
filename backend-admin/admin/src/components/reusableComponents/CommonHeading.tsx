import React from 'react'

type Props = {
  headName: string;
}

const CommonHeading = ({ headName }: Props) => {
  return (
    <h1 className='text-3xl font-semibold text-primaryTextColor text-center'>
      {headName}
      <hr />
    </h1>
  )
}

export default CommonHeading