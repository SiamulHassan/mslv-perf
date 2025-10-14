import { CreditCard, MessageSquare, Palette, Receipt, Settings, Shield, Star, Truck } from 'lucide-react'
import Link from 'next/link'

const ExtraTopNav = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-12">
      {/* Site Configuration */}
      <Link href={'/general-settings'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Settings className="w-6 h-6 text-blue-500" />
          </div>
          <span className="font-medium text-gray-800">Site Configuration</span>
        </div>
      </Link>

      {/* Themes & Color */}
      <Link href={'/general-settings/themes-color'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <Palette className="w-6 h-6 text-purple-500" />
          </div>
          <span className="font-medium text-gray-800">Themes & Color</span>
        </div>
      </Link>

      {/* Payment Settings */}
      <Link href={'/general-settings/payment-settings'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-yellow-600" />
          </div>
          <span className="font-medium text-gray-800">Payment Settings</span>
        </div>
      </Link>

      {/* Shipping Settings */}
      <Link href={'/general-settings/shipping-settings'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
            <Truck className="w-6 h-6 text-pink-500" />
          </div>
          <span className="font-medium text-gray-800">Shipping Settings</span>
        </div>
      </Link>

      {/* Communication */}
      <Link href={'/general-settings/communication'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-cyan-500" />
          </div>
          <span className="font-medium text-gray-800">Communication</span>
        </div>
      </Link>

      {/* Review & Rating */}
      <Link href={'/general-settings/review-ratings'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <Star className="w-6 h-6 text-purple-500" />
          </div>
          <span className="font-medium text-gray-800">Review & Rating</span>
        </div>
      </Link>

      {/* Tax & Vat */}
      <Link href={'/general-settings/tax-vat'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <Receipt className="w-6 h-6 text-green-500" />
          </div>
          <span className="font-medium text-gray-800">Tax & Vat</span>
        </div>
      </Link>

      {/* System & Security */}
      <Link href={'/general-settings/system-security'} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-red-500" />
          </div>
          <span className="font-medium text-gray-800">System & Security</span>
        </div>
      </Link>
    </section>
  )
}

export default ExtraTopNav