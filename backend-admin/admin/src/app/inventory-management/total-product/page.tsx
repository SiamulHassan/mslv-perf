
'use client';

import { AdminGuard, PermissionGurd } from '@/components/reusableComponents';
import { InventoryCategoryTable, PageLayout, StatCard, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components';
import {
  Shirt,
  Users,
  Baby,
  Home,
  Gift,
  PartyPopper,
  Dumbbell,
  Heart,
  Gem,
  Sofa,
  ChartNoAxesCombined,
  Square,
  Eye,
  ArrowUpDown,
  Funnel,
  Download, // <--- added one common icon
} from 'lucide-react';
import Skeleton from 'react-loading-skeleton';
import { useState } from 'react';
import { ProductPagination } from '@/components/product-table';

type Stat = {
  title: string;
  value?: number;
  sub: string;
  icon: React.ReactNode;
  iconBg: string;
};


const page = () => {

  const stats: Stat[] = [
    {
      title: 'Total Proiduct',
      value: 3000,
      sub: 'total product',
      icon: <Shirt className='text-[#25aae3]' />,
      iconBg: 'bg-[#ecf1fb]',
    },
    {
      title: 'Tottal Stock Product',
      value: 2500,
      sub: 'stock product',
      icon: <Users className='text-[#f8b66e]' />,
      iconBg: 'bg-[#feebd6]',
    },
    {
      title: 'Low Stock Product',
      value: 700,
      sub: 'Low stock',
      icon: <Baby className='text-[#6bc3ba]' />,
      iconBg: 'bg-[#e0efec]',
    },
    {
      title: 'Out of Stock Product',
      value: 700,
      sub: 'Low stock',
      icon: <Baby className='text-[#6bc3ba]' />,
      iconBg: 'bg-[#e0efec]',
    },
    {
      title: 'All Category',
      value: 0,
      sub: 'Low stock',
      icon: <Baby className='text-[#6bc3ba]' />,
      iconBg: 'bg-[#e0efec]',
    }
  ];

  const inventory = [
    {
      id: '#1002',
      category: 'Mens',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1004',
      category: 'Womens',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1007',
      category: 'Kids',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1009',
      category: 'Family',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1011',
      category: 'Eid',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1013',
      category: 'Festivals',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1015',
      category: 'Sports',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1018',
      category: 'Lingerie',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1019',
      category: 'Wedding',
      qty: 100,
      stock: '80',
      sales: '20',
    },
    {
      id: '#1020',
      category: 'Home Textile',
      qty: 100,
      stock: '80',
      sales: '20',
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Slice products based on currentPage
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentInventory = inventory.slice(indexOfFirst, indexOfLast);

  return (
    <AdminGuard>
      <PageLayout>
        <PermissionGurd permission={['category']}>
          <section className='min-h-screen space-y-4'>
            {/* Stats Section */}
            <div className='flex justify-start items-center flex-wrap gap-4 mb-10 '>
              {stats.map((stat, i) => (
                <div className='w-full lg:w-[450px]'>
                  <StatCard
                    key={i}
                    title={stat?.title}
                    value={stat?.value}
                    sub={stat?.sub}
                    icon={stat?.icon}
                    iconBg={stat?.iconBg}
                  // now same black icon for all cards
                  />
                </div>
              ))}
            </div>

            <div className='mt-6'>
              <div className='hidden md:block bg-box rounded-2xl shadow p-4'>
                <ul className='flex items-center justify-between w-full pb-6 border-b-2 border-gray-300'>
                  <li className='flex flex-wrap gap-2 items-center'>
                    <button className='border-2 bg-[#f0f0ef] border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium cursor-pointer'>
                      Inventory
                    </button>
                    <button className='border-2 border-commonBorderColor px-3 py-1 rounded-md text-xs md:text-base text-primaryTextColor font-medium flex items-center gap-2 cursor-pointer'>
                      <ArrowUpDown size={16} className='text-gray-600' />
                      Sort
                    </button>

                    <button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Funnel className='w-[18px] text-gray-400' /></button>
                    <button className='border-2 border-commonBorderColor rounded-md px-2 py-1'><Download className='w-[18px] text-gray-400' /></button>
                  </li>
                </ul>

                <div className='mt-6'>
                  <Table>
                    <TableHead>
                      <TableRow className='bg-background'>
                        <TableHeader className='flex items-center gap-2 whitespace-nowrap'>
                          <Square size={16} className='text-gray-500' />
                          ID
                        </TableHeader>
                        <TableHeader className='whitespace-nowrap'>Category</TableHeader>
                        <TableHeader className='whitespace-nowrap'>QTY</TableHeader>
                        <TableHeader className='whitespace-nowrap'>Stock</TableHeader>
                        <TableHeader className='whitespace-nowrap'>Sales</TableHeader>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {
                        currentInventory?.map((item, idx) => (
                          <TableRow
                            key={idx}
                            className='bg-white text-gray-600 hover:bg-gray-50 transition-colors'
                          >
                            <TableCell className='flex items-center gap-2'>
                              <Square size={16} className='text-gray-500' />
                              {item?.id}
                            </TableCell>
                            <TableCell>{item?.category}</TableCell>
                            <TableCell>{item?.qty}</TableCell>
                            <TableCell>{item?.stock}</TableCell>
                            <TableCell>{item?.sales}</TableCell>
                          </TableRow>
                        ))
                      }
                    </TableBody>
                  </Table>

                  {/* ✅ Pagination UI (only show if more than itemsPerPage) */}
                  {inventory.length > itemsPerPage && (
                    <div className="mt-6">
                      <ProductPagination
                        totalItems={inventory.length}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        onPageChange={setCurrentPage}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </PermissionGurd>
      </PageLayout>
    </AdminGuard>
  )
}

export default page