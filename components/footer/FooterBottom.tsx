import { footerPayments, footerSections, footerShippings } from '@/lib/footerData'
import React from 'react'

type Props = {}

const FooterBottom = (props: Props) => {

  const socialSection = footerSections.find(
    (section) => section.title === "SOCIAL LINKS"
  );

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-4 text-gray-400 text-sm">
      <div className="flex flex-col items-start gap-1">
        <span className="font-semibold text-white">Shipping System:</span>
        <div className="flex gap-1">
          {footerShippings.map((src, i) => (
            <img key={i} src={src} alt="shipping" className="w-[40px] h-[20px] bg-gray-100" />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start gap-2">
        <span className="font-semibold text-white">Payment Method:</span>
        <div className="flex gap-1">
          {footerPayments.map((src, i) => (
            <img key={i} src={src} alt="payment" className="w-[40px] h-[20px] bg-gray-100" />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start gap-2">
        <span className="font-semibold text-white">Our Social Links:</span>
        <div className="flex gap-2">
          {socialSection?.links.map((link, i) => (
            <a key={i} target='_blank' href={link.href} className='w-[40px] h-[20px] bg-gray-100' />
          ))}
        </div>
      </div>
    </div>
  )
}

export default FooterBottom