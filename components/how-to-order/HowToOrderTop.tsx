import React from 'react'
import { Flex, SecondaryHead } from '@/components/reusables'

type Props = {
  howToOrderVideo: string;
}

const HowToOrderTop = ({ howToOrderVideo }: Props) => {
  return (
    <section className='py-20 '>
      <SecondaryHead secondaryHead='How To Order' />

      <Flex className='items-end justify-between px-60'>
        <p>
          How to Order learn by the video
        </p>
        <iframe
          src={howToOrderVideo}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          className=' mt-10 lg:w-[600px] lg:h-[400px]'></iframe>
      </Flex>
    </section>
  )
}

export default HowToOrderTop