"use client"
import React, { useEffect } from 'react'
import { Container, Flex } from '@/components/reusables'
import { aboutUsHeadData } from '@/app/api/fakeApi/aboutUsData'
import Aos from 'aos'
import 'aos/dist/aos.css';
import parse from 'html-react-parser'

type Props = {
  aboutUsInfo: any;
}

const AboutUsTopSec = ({aboutUsInfo}: Props) => {
  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])

  return (
    <section className='bg-[#fff] pt-25 pb-40 font-primaryFont'>
      <Container>
        <Flex data-aos="fade-down" className='flex-col lg:flex-row justify-between items-center gap-5'>
          <Flex className='flex-col items-start lg:w-[600px]'>
            <h1 className='text-4xl font-bold text-aboutUsHead'>About Us</h1>
              <div className='mt-8 text-aboutUsInfo whitespace-pre-line '>
                {
                  parse(aboutUsInfo)
                }
              </div>

          </Flex>
          <div>
            <img data-aos="fade-up" src='/locals/about-us1.webp' alt='About Us' className='w-[600px]' />
          </div>
        </Flex>
      </Container>
    </section>
  )
}

export default AboutUsTopSec