import React from 'react'

type Props = {}

const SeoSettings = (props: Props) => {
  return (
    <div className="bg-white shadow rounded-xl">
      {/* Header */}
      <div className="border-b-2 border-gray-300 rounded-sm px-10 pt-8 pb-6 ">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <span className="font-bold">🔍</span> SEO Settings
        </h2>
      </div>

      {/* Global SEO Sub-heading */}

      {/* Form */}
      <form className="space-y-5 p-6">
      <h3 className="text-lg font-medium mb-4 border-b-2 border-gray-300 rounded-sm pb-8">Global SEO</h3>
        {/* Site Title */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Site Title
          </label>
          <input
            type="text"
            placeholder="My eCommerce Store"
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Site Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Site Description
          </label>
          <textarea
            placeholder="The best eCommerce store for all your needs..."
            rows={3}
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Keywords */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Keywords
          </label>
          <input
            type="text"
            placeholder="ecommerce, shopping, online store, products"
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <p className="text-sm text-gray-500 mt-1">
            Separate keywords with commas
          </p>
        </div>

        {/* Sitemap URL */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Sitemap URL
          </label>
          <input
            type="text"
            placeholder="https://mystore.com/sitemap.xml"
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Robots.txt */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Robots.txt
          </label>
          <textarea
            placeholder="User-agent: *&#10;Allow: /"
            rows={3}
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Save Button */}
        <div>
          <button
            type="button"
            className="bg-teal-600 text-white px-6 py-2 rounded-lg shadow hover:bg-teal-700 transition"
          >
            Save Global SEO Settings
          </button>
        </div>
      </form>
    </div>
  )
}

export default SeoSettings