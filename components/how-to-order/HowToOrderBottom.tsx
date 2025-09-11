import React from 'react'
import parse from 'html-react-parser'

type Props = {
  howToOrderInfo : any;
}

const HowToOrderBottom = ({howToOrderInfo}: Props) => {
  return (
    <section className='pb-20'>
      <div className='lg:w-[600px] m-auto'>
        {parse(howToOrderInfo)}
      </div>
    </section>
  )
}

export default HowToOrderBottom;
