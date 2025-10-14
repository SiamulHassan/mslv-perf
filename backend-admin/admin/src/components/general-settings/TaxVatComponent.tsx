"use client";
import { FileText } from "lucide-react"
import { useState } from "react";


const TaxVatComponent = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-6 h-6 text-teal-600" />
        <h2 className="text-xl font-semibold text-gray-800">Tax & VAT Settings</h2>
      </div>


      <div className="flex items-start justify-between h-[100px]">
        {/* Enable Tax Calculation Toggle */}
        <div className="flex items-center gap-10 ">
          <label className="text-sm font-medium text-gray-800">
            Enable Tax Calculation
          </label>
          <button
            onClick={() => setIsEnabled(!isEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 ${isEnabled ? 'bg-teal-600' : 'bg-gray-300'
              }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
            />
          </button>
        </div>

        {/* Tax Rate */}
        <div className="w-[400px]">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tax Rate (%)
          </label>
          <input
            type="number"
            step="0.01"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            placeholder="Enter tax rate"
          />
        </div>

        {/* VAT Number */}
        <div className="w-[400px]">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            VAT Number
          </label>
          <input
            type="text"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            placeholder="Enter VAT number"
          />
        </div>
      </div>

      {/* Tax Type */}
      <div className="w-[400px]">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tax Type
        </label>
        <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
          <option>Exclusive</option>
          <option>Inclusive</option>
        </select>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
          Save
        </button>
        <button className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Cancel
        </button>
      </div>
    </div>
  )
}

export default TaxVatComponent