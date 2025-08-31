import React from 'react'
import { Flex, AboutCart, Container } from '@/components/reusables';
import { aboutUsCartData } from '@/app/api/fakeApi/aboutUsData';

type Props = {}

const AboutUsCartSec = (props: Props) => {
  return (
    <Container>
      <Flex className='flex-col lg:flex-row justify-center gap-20 pt-20 mt-[-200px] font-primaryFont'>
        {
          aboutUsCartData?.map((cart) => (
            <AboutCart key={cart.id} cartIcon={cart.cartIcon} cartIconBg={cart.iconColor} cartDescription={cart.cartInfo} />
          ))
        }
      </Flex>
    </Container>
  )
}

export default AboutUsCartSec