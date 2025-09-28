import React from 'react'
import { AboutUsTopSec, AboutUsCartSec, AboutUsBottomSec } from '@/components/about-us'
import getAll from '@/lib/ssr/getAll';

const AboutUsCompo = async () => {
  const aboutData = await getAll({ path: 'about-contents' });
  // console.log('aboutData::', aboutData);

  const aboutUsCarts = [
    {
      id: 1,
      cartIcon: "https://previews.123rf.com/images/bestvectorstock/bestvectorstock1808/bestvectorstock180811648/107211338-telescope-vector-icon-isolated-on-transparent-background-telescope-logo-concept.jpg",
      iconColor: "#fd0dd1",
      cartInfo: aboutData?.data[0]?.cardTextOne
    },
    {
      id: 2,
      cartIcon: "https://previews.123rf.com/images/bestvectorstock/bestvectorstock1808/bestvectorstock180811648/107211338-telescope-vector-icon-isolated-on-transparent-background-telescope-logo-concept.jpg",
      iconColor: "#3ec9be",
      cartInfo: aboutData?.data[0]?.cardTextTwo
    },
    {
      id: 3,
      cartIcon: "https://previews.123rf.com/images/bestvectorstock/bestvectorstock1808/bestvectorstock180811648/107211338-telescope-vector-icon-isolated-on-transparent-background-telescope-logo-concept.jpg",
      iconColor: "#ffab56",
      cartInfo: aboutData?.data[0]?.cardTextThree
    },
  ]

  const aboutUsMission = [
    {
      id: 1,
      missionColor: "#feb028",
      missionImg: "/locals/about-us2.webp",
      missionInfo: aboutData?.data[0]?.cardTextFour
    },
    {
      id: 2,
      missionColor: "#e36a67",
      missionImg: "/locals/about-us3.webp",
      missionInfo: aboutData?.data[0]?.cardTextFive
    }
  ]

  return (
    <>
      <AboutUsTopSec aboutUsInfo={aboutData?.data[0]?.aboutUsText} />

      <AboutUsCartSec aboutUsCartData={aboutUsCarts} />

      <AboutUsBottomSec aboutUsMissions={aboutUsMission} />
    </>
  )
}

export default AboutUsCompo