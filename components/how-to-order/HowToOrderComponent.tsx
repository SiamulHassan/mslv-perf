import React from 'react'
import { HowToOrderTop, HowToOrderBottom } from '@/components/how-to-order'
import getAll from '@/lib/ssr/getAll'

const HowToOrderComponent = async () => {

  const howToOrderData = await getAll({ path: 'how-to-order' });

  return (
    <>
      <HowToOrderTop howToOrderVideo={howToOrderData[0]?.iframeUrl}/>
      <HowToOrderBottom howToOrderInfo={howToOrderData[0]?.content}/>
    </>
  )
}

export default HowToOrderComponent