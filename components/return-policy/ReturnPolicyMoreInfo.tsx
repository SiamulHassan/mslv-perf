'use client'
import React, { useEffect } from 'react'
import { Container, Flex, ReturnPolicyBottomCards } from '@/components/reusables'
import { returnPolicyDetails } from '@/app/api/fakeApi/returnPolicy'
import Aos from 'aos'
import parse from 'html-react-parser'

type Props = {
  refundPolicyMoreInfo: any
}

const ReturnPolicyMoreInfo = ({ refundPolicyMoreInfo }: Props) => {
  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])

  console.log('refundPolicyMoreInfo', refundPolicyMoreInfo)
  return (
    <section data-aos="fade-up" className='py-20'>
      <Container className="gap-20">
        {/* Top Cards Row */}
        <Flex className="gap-20 justify-between flex-col md:flex-row">
          <ReturnPolicyBottomCards
            returnPolicyTitle={"Refund Policy:"}
            returnPolicyDetails={refundPolicyMoreInfo?.refundPolicy}
          />
          <ReturnPolicyBottomCards
            returnPolicyTitle={"How to Exchange:"}
            returnPolicyDetails={refundPolicyMoreInfo?.howToExchange}
          />
        </Flex>

        {/* Bottom Blue Card */}
        <div className="bg-[#80befc] mt-20 rounded-2xl shadow-xl p-8 text-white">
          <div className="lg:w-[800px] m-auto">
            {/* Notes Section */}
            <div>
              <h2 className="text-xl font-bold">
                Note:
              </h2>
              <ul className='ml-14'>
                {
                  refundPolicyMoreInfo.note?.map((item: any, index: number) => (
                    <li key={index} className="list-disc">
                      {parse(item)}
                    </li>
                  ))
                }
              </ul>
            </div>

            {/* Not Eligible Section */}
            <div className='mt-14'>
              <h2 className="text-xl font-bold">
                Not Eligible for Return/Refund:
              </h2>
              <ul className='ml-14'>
                {
                  refundPolicyMoreInfo.notEligible?.map((item: any, index: number) => (
                    <li key={index} className="list-disc">
                      {parse(item)}
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ReturnPolicyMoreInfo