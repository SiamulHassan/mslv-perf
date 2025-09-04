'use client'
import React, { useEffect } from 'react'
import { Container, Flex, ReturnPolicyBottomCards } from '@/components/reusables'
import { returnPolicyDetails } from '@/app/api/fakeApi/returnPolicy'
import Aos from 'aos'

type Props = {}

const ReturnPolicyMoreInfo = (props: Props) => {
  useEffect(() => {
    Aos.init({
      duration: 700,
      once: true,
    })
    Aos.refresh() // ensures it re-checks DOM
  }, [])
  return (
    <section data-aos="fade-up" className='py-20'>
      <Container className="gap-20">
        {/* Top Cards Row */}
        <Flex className="gap-20">
          <ReturnPolicyBottomCards
            returnPolicyTitle={returnPolicyDetails.refundPolicy.title}
            returnPolicyDetails={returnPolicyDetails.refundPolicy.items}
          />
          <ReturnPolicyBottomCards
            returnPolicyTitle={returnPolicyDetails.exchangePolicy.title}
            returnPolicyDetails={returnPolicyDetails.exchangePolicy.items}
          />
        </Flex>

        {/* Bottom Blue Card */}
        <div className="bg-[#80befc] mt-20 rounded-2xl shadow-xl p-8 text-white">
          <div className="w-[800px] m-auto">
            {/* Notes Section */}
            <div>
              <h2 className="text-xl font-bold">
                {returnPolicyDetails.notes.title}
              </h2>
              <ul className='ml-14'>
                {
                  returnPolicyDetails?.notes.items.map((item, index) => (
                    <li key={index} className="list-disc">
                      {item.text}
                    </li>
                  ))
                }
              </ul>
            </div>

            {/* Not Eligible Section */}
            <div className='mt-14'>
              <h2 className="text-xl font-bold">
                {returnPolicyDetails.notEligible.title}
              </h2>
              <ul className='ml-14'>
                {
                  returnPolicyDetails.notEligible.items.map((item, index) => (
                    <li key={index} className="list-disc">
                      {item.text}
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