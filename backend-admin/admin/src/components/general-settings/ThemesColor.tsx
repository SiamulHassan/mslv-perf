import { Facebook, Instagram, Linkedin, Palette, Youtube } from 'lucide-react'
import { TikTok_Sans } from 'next/font/google'
import React from 'react'
import { FaTiktok } from 'react-icons/fa'

const ThemesColor = () => {
  return (
    <div className=" mx-auto space-y-6">
      {/* Theme & Color Settings Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Palette className="w-6 h-6 text-teal-600" />
          <h2 className="text-xl font-semibold text-gray-800">Theme & Color Settings</h2>
        </div>

        <div className="space-y-6">
          {/* Select Theme */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Theme
            </label>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-2 border-2 border-teal-600 bg-white text-gray-800 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Default
              </button>
              <button className="px-6 py-2 border border-gray-300 bg-white text-gray-800 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Light
              </button>
              <button className="px-6 py-2 border border-gray-300 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors">
                Dark
              </button>
            </div>
          </div>

          {/* Color Settings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Primary Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Color
              </label>
              <div className="flex gap-2">
                <div className="w-12 h-10 bg-teal-600 rounded-lg border border-gray-300 flex-shrink-0"></div>
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="#008080"
                />
              </div>
            </div>

            {/* Secondary Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secondary Color
              </label>
              <div className="flex gap-2">
                <div className="w-12 h-10 bg-teal-600 rounded-lg border border-gray-300 flex-shrink-0"></div>
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="#008080"
                />
              </div>
            </div>

            {/* Background Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Background Color
              </label>
              <div className="flex gap-2">
                <div className="w-12 h-10 bg-white rounded-lg border border-gray-300 flex-shrink-0"></div>
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="#FFFFFF"
                />
              </div>
            </div>

            {/* Text Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Color
              </label>
              <div className="flex gap-2">
                <div className="w-12 h-10 bg-gray-900 rounded-lg border border-gray-300 flex-shrink-0"></div>
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="#000000"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
            Save
          </button>
        </div>
      </div>

      {/* Header & Footer Settings Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">H</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-800">Header & Footer Settings</h2>
        </div>

        <div className="space-y-6">
          {/* Header and Footer Colors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Header Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Header Color
              </label>
              <div className="flex gap-2">
                <div className="w-12 h-10 bg-teal-600 rounded-lg border border-gray-300 flex-shrink-0"></div>
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="#008080"
                />
              </div>
            </div>

            {/* Header Logo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Header Logo
              </label>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm">
                Choose file
              </button>
            </div>

            {/* Footer Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Footer Color
              </label>
              <div className="flex gap-2">
                <div className="w-12 h-10 bg-teal-600 rounded-lg border border-gray-300 flex-shrink-0"></div>
                <input
                  type="text"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="#008080"
                />
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Social Links
            </label>
            <div className="space-y-3">
              {/* Facebook */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Facebook className="w-5 h-5 text-gray-600" />
                </div>
                <input
                  type="url"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="Facebook URL"
                />
              </div>

              {/* YouTube */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Youtube className="w-5 h-5 text-gray-600" />
                </div>
                <input
                  type="url"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="Youtube URL"
                />
              </div>

              {/* TikTok */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FaTiktok />
                </div>
                <input
                  type="url"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="Tiktok URL"
                />
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Linkedin className="w-5 h-5 text-gray-600" />
                </div>
                <input
                  type="url"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="LinkedIn URL"
                />
              </div>

              {/* Instagram */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-gray-600" />
                </div>
                <input
                  type="url"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="Instagram URL"
                />
              </div>

              {/* Threads */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.186 3.5c-2.78 0-4.597.857-5.796 2.045a7.98 7.98 0 0 0-1.464 2.385l1.867.702c.26-.692.672-1.347 1.243-1.917.93-.93 2.264-1.465 4.15-1.465 1.796 0 3.081.484 3.93 1.283.849.798 1.283 1.893 1.283 3.217v.354a9.586 9.586 0 0 0-3.93-.826c-2.264 0-4.045.595-5.33 1.78-1.284 1.186-1.93 2.78-1.93 4.781 0 1.947.646 3.54 1.93 4.78 1.285 1.242 2.978 1.867 5.077 1.867 2.528 0 4.527-.959 5.996-2.877v2.465h1.93V10.37c0-1.947-.673-3.54-2.017-4.78-1.344-1.241-3.217-1.867-5.614-1.867zm.151 14.85c-1.644 0-2.966-.447-3.967-1.344-1.001-.897-1.502-2.117-1.502-3.66 0-1.543.521-2.763 1.564-3.66 1.043-.897 2.395-1.344 4.057-1.344 1.356 0 2.62.26 3.79.781v4.78c0 1.53-.583 2.856-1.75 3.978-1.167 1.122-2.53 1.469-3.192 1.469z" />
                  </svg>
                </div>
                <input
                  type="url"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="Threads URL"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default ThemesColor