import { CreditCard } from 'lucide-react'

const PaymentSettingsComponent = () => {
  return (
    <section className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
          <CreditCard className="w-8 h-8 text-teal-600" />
        </div>
        <h2 className="text-2xl font-semibold text-gray-800">Payment Settings</h2>
      </div>

      <div className="space-y-6">
        {/* Enable Payment Methods */}
        <div className='flex items-start w-full gap-10'>
          <div className="w-[800px]">
            <label className="block text-lg font-medium text-gray-800 mb-4">
              Enable Payment Methods
            </label>

            <div className='flex flex-wrap gap-10'>

              {/* Credit Card */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Credit Card</span>
              </label>

              {/* Debit Card */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Debit Card</span>
              </label>

              {/* Bank Transfer */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Bank Transfer</span>
              </label>

              {/* Mobile Banking */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Mobile Banking</span>
              </label>

              {/* Cash on Delivery */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-teal-600 border-gray-300 rounded focus:ring-2 focus:ring-teal-500 cursor-pointer"
                />
                <span className="text-gray-700 group-hover:text-gray-900">Cash on Delivery</span>
              </label>
            </div>
          </div>

          {/* Bank Account Details */}
          <div className='w-full'>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Bank Account Details
            </label>
            <input
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none"
              placeholder="Enter bank account details..."
            />
          </div>
        </div>

        {/* Payment Instructions */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">
            Payment Instructions
          </label>
          <textarea
            className="w-[800px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none"
            placeholder="Please complete your payment within 24 hours of placing your order."
            defaultValue="Please complete your payment within 24 hours of placing your order."
          ></textarea>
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
    </section>

  )
}

export default PaymentSettingsComponent