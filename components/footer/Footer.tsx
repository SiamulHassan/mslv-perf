import React from 'react'
import FooterTop from './FooterTop'
import FooterBottom from './FooterBottom'
import Link from 'next/link'
import { footerApps, footerSections } from '@/lib/footerData'
import FooterColumn from './FooterColumn'

type Props = {}

const Footer = (props: Props) => {
  return (
    <footer className="bg-[#555555] text-[#ffffff] text-sm">
      <div className="container mx-auto px-4">
        {/* Top */}
        <FooterTop />

        {/* Middle */}
        <div className="grid md:grid-cols-5 gap-8 py-8 border-b border-t border-gray-400">
          {footerSections.map((section, i) => (
            <FooterColumn key={i} section={section} />
          ))}

          {/* Apps */}
          <div>
            <h3 className="font-semibold text-white">AVAILABLE ON:</h3>
            <div className="flex gap-2 my-4">
              {footerApps.map((app, i) => (
                <Link key={i} href={app.href}>
                  <img
                    src={app.img}
                    alt={app.label}
                    width={120}
                    height={40}
                    className="rounded-md w-full h-[50px] bg-gray-200"
                  />
                </Link>
              ))}
            </div>
            <p className="text-white font-semibold">Join our newsletter!</p>
            <p className="text-xs text-gray-400">
              Will be used in accordance with our{" "}
              <Link href="/privacy-policy" className="text-yellow-500">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom */}
        <FooterBottom />

        <p className="text-center text-gray-400 py-4 text-xs">
          © MSLV Fashion. 2025. All Rights & Reserved
        </p>
      </div>
    </footer>
  )
}

export default Footer