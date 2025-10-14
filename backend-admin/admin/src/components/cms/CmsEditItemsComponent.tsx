import { cmsData } from '@/data/cmsData'
import Link from 'next/link'
import React from 'react'
import { FiExternalLink } from 'react-icons/fi'

const CmsEditItemsComponent = () => {
  return (
    <div className="bg-box shadow rounded-2xl overflow-hidden mt-20 py-4 px-10">
      <table className="w-full text-sm py-4">
        <thead className=" border-b-2 border-commonBorderColor text-primaryTextColor">
          <tr>
            <th className="text-start py-3 font-medium ">Pages</th>
            <th className="text-end py-3 font-medium">Modify</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-commonBorderColor ">
          {cmsData.map(({ id, title, path, icon: Icon }) => (
            <tr key={id} className="hover:bg-gray-50 ">
              <td className="py-2 flex items-center gap-2">
                <Icon className="text-primaryTextColor" size={24} />
                <span className='text-primaryTextColor'>{title}</span>
              </td>
              <td className="py-2 text-end">
                <Link href={`/cms/${path}`}>
                  <button className="text-blue-600 hover:text-blue-400 cursor-pointer">
                    <FiExternalLink size={26} />
                  </button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CmsEditItemsComponent