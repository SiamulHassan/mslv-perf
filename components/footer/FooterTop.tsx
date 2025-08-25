import React from 'react'

type Props = {}

const FooterTop = (props: Props) => {
  return (
    <div className="flex items-center justify-between gap-6 py-6  text-center md:text-left">
      <ul className='flex items-center gap-4'>
        <li>
          <img src="/path/to/image1.jpg" alt="Delivery" className='w-[60px] h-[60px] bg-gray-100' />
        </li>
        <li className='text-center'>
          <p className="font-bold text-white">দেশব্যাপী ডেলিভারি</p>
          <p className="text-gray-300 text-sm">
            আমরা আমাদের ডেলিভারিরত পণ্য ফুটেজের সাথে
            <br /> সারা দেশে ডেলিভারি করে থাকি।
          </p>
        </li>
      </ul>

      <ul className='flex items-center gap-4 border-l-2 border-r-2 border-gray-300 px-20 '>
        <li>
          <img src="/path/to/image1.jpg" alt="Delivery" className='w-[60px] h-[60px] bg-gray-100' />
        </li>
        <li className='text-center'>
          <p className="font-bold text-white">নিরাপদ মূল্যপরিশোধ</p>
          <p className="text-gray-300 text-sm">
            আমাদের পেমেন্ট সিস্টেম, দেশের সর্বাধিক জনপ্রিয়
            <br /> ও নিরাপদ পেমেন্ট পদ্ধতিতে।
          </p>
        </li>
      </ul>


      <ul className='flex items-center gap-4'>
        <li>
          <img src="/path/to/image1.jpg" alt="Customer Support" className='w-[60px] h-[60px] bg-gray-100' />
        </li>
        <li className='text-center'>
          <p className="font-bold text-white">কাস্টমার সাপোর্ট</p>
          <p className="text-gray-300 text-sm">
            সহজ যেকোনো সমস্যা সমাধানের জন্য আমাদের আছে,
            <br /> ২৪/৭ সার্বক্ষণিক কাস্টমার সেবা।
          </p>
        </li>
      </ul>
    </div>
  )
}

export default FooterTop