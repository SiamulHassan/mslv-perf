import { section } from 'framer-motion/m'
import React from 'react'
import { SecondaryHead } from '@/components/reusables'

type Props = {}

const HowToOrderTop = (props: Props) => {
  return (
    <section className='py-20'>
      <SecondaryHead secondaryHead='How To Order'/>

      <iframe 
      src="https://www.youtube.com/embed/BIG1h2vG-Qg?si=rR4WZJDE__RK0TOI" 
      title="YouTube video player" 
      frameBorder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      referrerPolicy="strict-origin-when-cross-origin" 
      className='m-auto mt-10 lg:w-[600px] lg:h-[400px]'></iframe>
    </section>
  )
}

export default HowToOrderTop