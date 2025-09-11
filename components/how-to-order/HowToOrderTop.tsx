import React from 'react'
import { SecondaryHead } from '@/components/reusables'

type Props = {
  howToOrderVideo: string;
}

const HowToOrderTop = ({howToOrderVideo}: Props) => {
  return (
    <section className='py-20'>
      <SecondaryHead secondaryHead='How To Order'/>

      <iframe 
      src={howToOrderVideo}
      title="YouTube video player" 
      frameBorder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      referrerPolicy="strict-origin-when-cross-origin" 
      className='m-auto mt-10 lg:w-[600px] lg:h-[400px]'></iframe>
    </section>
  )
}

export default HowToOrderTop