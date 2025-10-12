import { Package, Truck } from "lucide-react"

const ShippingSettingsComponent = () => {
  return (
    <>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Truck className="w-6 h-6 text-teal-600" />
          <h2 className="text-xl font-semibold text-gray-800">Shipping Settings</h2>
        </div>

        <div className="space-y-6">
          {/* Shipping Rates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Free Shipping Threshold */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Free Shipping Threshold
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
                <option>12020</option>
                <option>10000</option>
                <option>15000</option>
                <option>20000</option>
              </select>
            </div>

            {/* Standard Shipping Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Standard Shipping Rate
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
                <option>60.00</option>
                <option>50.00</option>
                <option>70.00</option>
                <option>100.00</option>
              </select>
            </div>

            {/* Express Shipping Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Express Shipping Rate
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
                <option>12020</option>
                <option>10000</option>
                <option>15000</option>
                <option>20000</option>
              </select>
            </div>

            {/* International Shipping Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                International Shipping Rate
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
                <option>60.00</option>
                <option>50.00</option>
                <option>70.00</option>
                <option>100.00</option>
              </select>
            </div>
          </div>

          {/* Order Processing Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order Processing Time
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
                <option>3 days</option>
                <option>1 day</option>
                <option>2 days</option>
                <option>5 days</option>
                <option>7 days</option>
              </select>
            </div>
          </div>

          {/* Shipping Zones */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-4">
              Shipping Zones
            </label>
            <div className="flex flex-wrap gap-5 w-[300px]">
              {/* Local */}
              <label className="w-fit flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Local</span>
              </label>

              {/* Regional */}
              <label className=" flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Regional</span>
              </label>

              {/* National */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">National</span>
              </label>

              {/* International */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">International</span>
              </label>
            </div>
          </div>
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

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <Package className="w-6 h-6 text-teal-600" />
          <h2 className="text-xl font-semibold text-gray-800">Low Stock Setup</h2>
        </div>

        <div className="space-y-6">
          {/* Stock Thresholds */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Low Stock Threshold */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Low Stock Threshold
              </label>
              <input
                type="number"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter threshold"
              />
              <p className="text-xs text-gray-500 mt-1">
                Receive alerts when stock falls below this number
              </p>
            </div>

            {/* Out of Stock Threshold */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Out of Stock Threshold
              </label>
              <input
                type="number"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter threshold"
              />
            </div>

            {/* Notification Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notification Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="email@example.com"
              />
            </div>
          </div>

          {/* Enable Low Stock Alerts */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
              />
              <span className="text-gray-700 group-hover:text-gray-900 font-medium">
                Enable Low Stock Alerts
              </span>
            </label>
          </div>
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
    </>
  )
}

export default ShippingSettingsComponent