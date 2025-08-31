import React from 'react'
import { AboutUsTopSec, AboutUsCartSec, AboutUsBottomSec } from '@/components/about-us'

type Props = {}

const AboutUsCompo = (props: Props) => {
  return (
    <>
      <AboutUsTopSec />

      <AboutUsCartSec />

      <AboutUsBottomSec />
    </>
  )
}

export default AboutUsCompo