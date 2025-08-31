import React from 'react'
import { Flex, Container, AboutUsMission } from '@/components/reusables'
import { aboutUsMissionData } from '@/app/api/fakeApi/aboutUsData'

type Props = {}

const AboutUsBottomSec = (props: Props) => {
  return (
    <Flex className='flex-col gap-10 bg-[#f0f0f0] pt-[200px] py-20 overflow-x-hidden font-primaryFont'>
      <Container>
        {
          aboutUsMissionData?.map((mission, i) => (
            <AboutUsMission
              key={mission.id}
              {...mission}
              extraStyle={i % 2 !== 0 ? { flexDirection: 'row-reverse' } : {}}
              bandStyle={i % 2 === 0 ? 'right-[-45%] translate-x-[50%]' : 'left-[-45%] translate-x-[-50%]'} />
          ))
        }
      </Container>
    </Flex>
  )
}

export default AboutUsBottomSec