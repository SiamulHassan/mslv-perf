import React from 'react'
import { Flex , ReturnPolicyCards} from '@/components/reusables'
import { returnPolicyCard } from '@/app/api/fakeApi/returnPolicy'

type Props = {}

const ReturnPolicyCardSec = (props: Props) => {
  return (
    <Flex className='py-10 justify-center gap-14 font-primaryFont'>
      {
        returnPolicyCard?.map(item => (
          <ReturnPolicyCards 
          key={item.id} 
          returnPolicyNumber={item.id} 
          returnPolicyContent={item.content} />
        ))
      }
    </Flex>
  )
}

export default ReturnPolicyCardSec