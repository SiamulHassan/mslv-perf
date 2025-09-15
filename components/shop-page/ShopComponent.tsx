"use client";
import { Flex, ShopProductCard } from '@/components';
import React from 'react';
import { FilterMobile, ShopPageSidebar } from '@/components/shop-page';
const data = [...cartData['New Arrivals'], ...cartData['Upcoming Stock']];
import { RiLayoutGrid2Fill } from "react-icons/ri";
import { FaThList } from "react-icons/fa";
import cartData from '@/app/api/fakeApi/cartData';

type Props = {
  allProductsData?: any;
}

const ShopComponent = ({ allProductsData }: Props) => {
  // console.log('allProductsData:', allProductsData);
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');

  return (
    <div className='grid grid-cols-1 lg:grid-cols-[260px_minmax(375px,_1fr)] gap-x-4 mt-8'>
      <div className='w-full h-full hidden lg:block'>
        <ShopPageSidebar />
      </div>
      {/* mobile version shop page sidebar */}
      <FilterMobile />

      <div>
        <Flex className='pt-2 pb-12 justify-between'>
          <Flex className='flex-col sm:flex-row gap-4 sm:items-center text-[#00000077]'>
            <p>Sort by : </p>
            <select name="" id="" className='border border-[#00000044] rounded-sm outline-none'>
              <option hidden value="">Default Sorting</option>
              <option value="newArrival">New Arrival</option>
              <option value="bestSelling">Best Selling</option>
              <option value="customerChoice">Customer Choice</option>
            </select>
          </Flex>

          <Flex className='flex-col sm:flex-row gap-2 items-end sm:items-center text-[#00000077]'>
            <Flex className='gap-2 items-center'>
              <p>Show : </p>
              <select name="" id="" className='border border-[#00000044] rounded-sm outline-none'>
                <option hidden value="">12</option>
                <option value="newArrival">20</option>
                <option value="bestSelling">25</option>
              </select>
            </Flex>
            <Flex className='gap-2'>

              <RiLayoutGrid2Fill
                onClick={() => setViewMode('grid')}
                className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${viewMode === 'grid' ? 'border-black text-black' : 'border-[#00000077] text-[#00000099]'
                  }`}
              />
              <FaThList
                onClick={() => setViewMode('list')}
                className={`p-[2px] border rounded-sm text-[28px] cursor-pointer ${viewMode === 'list' ? 'border-black text-black' : 'border-[#00000077] text-[#00000099]'
                  }`}
              />
            </Flex>
          </Flex>
        </Flex>

        <div className='product-card mb-section'>
          <div className={viewMode === 'grid'
            ? 'grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-x-6 gap-y-10'
            : 'flex flex-col gap-6'}>

            {allProductsData?.map((item: any) => (
              <ShopProductCard
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.images}
                discount={item.discount}
                rating={item.rating}
                regularPrice={item.regularPrice}
                sellPrice={item.sellPrice}
                gridColDesign={viewMode === 'grid' ? 'flex-col' : 'flex-col sm:flex-row gap-4 lg:gap-10'}
                gridColExtraDesign={viewMode === 'grid' ? 'justify-center text-center' : 'text-center sm:text-start justify-start'}
                gridColBtnDesign={viewMode !== 'grid' && 'sm:w-fit'}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShopComponent