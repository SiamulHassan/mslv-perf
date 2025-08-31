import React from 'react'
import { Flex } from '../reusables'
import {ApplyCurcullerInfo, ApplyFormPart} from '@/components/apply'

type Props = {}

const ApplyComponent = (props: Props) => {
  return (
    <Flex className='flex-col items-center lg:flex-row py-20 gap-10 lg:items-start'>
      <ApplyCurcullerInfo />
      <ApplyFormPart />
    </Flex>
  )
}

export default ApplyComponent