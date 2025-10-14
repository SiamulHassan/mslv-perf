import React from 'react'

type Props = {}

const AnalytickTracking = (props: Props) => {
  return (
     <div className="bg-white shadow rounded-xl">
      {/* Header */}
      <div className="border-b-2 border-gray-300 rounded-sm px-10 pt-10 pb-6 ">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <span className="font-bold">⚡</span> Analytics & Tracking
        </h2>
      </div>

      {/* Form */}
      <form className="space-y-5 p-6 mt-4">
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Google Analytics Tracking ID
          </label>
          <input
            type="text"
            placeholder="Enter Google Analytics ID"
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Facebook Pixel ID
          </label>
          <input
            type="text"
            placeholder="Enter Facebook Pixel ID"
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Google Tag Manager Container ID
          </label>
          <input
            type="text"
            placeholder="Enter GTM Container ID"
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Custom Scripts
          </label>
          <textarea
            placeholder="Paste your custom scripts here..."
            rows={4}
            className="w-full border-2 border-gray-300 rounded-sm px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div>
          <button
            type="button"
            className="bg-teal-600 text-white px-6 py-2 rounded-lg shadow hover:bg-teal-700 transition"
          >
            Save Tracking Settings
          </button>
        </div>
      </form>
    </div>
  )
}

export default AnalytickTracking