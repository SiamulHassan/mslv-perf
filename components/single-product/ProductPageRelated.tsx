import React from 'react'
import { ShopProductCard } from '../reusables'
import cartData from '@/app/api/fakeApi/cartData';

type Props = {}

const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];

const ProductPageRelated = (props: Props) => {
  return (
    <section className='mt-10'>
      <h1 className='text-2xl font-bold text-[#00000099] pb-2 border-b-2 border-[#00000088]'>Relatred Product</h1>

      <div className='grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-10 mt-6 lg:px-20'>
        {
          data?.slice(0, 4).map(item => (
            <ShopProductCard
              key={item.id}
              title={item.title}
              image={item.image}
              discount={item.discount}
              rating={item.rating}
              price={item.price}
              oldPrice={item.oldPrice}
              gridColDesign='flex-col'
              gridColExtraDesign='justify-center text-center'
            />
          ))
        }
      </div>
    </section>
  )
}

export default ProductPageRelated