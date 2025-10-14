import { Cloud, Copy, Database, Download, Edit2, Filter, HardDrive, Plus, Trash2 } from "lucide-react";

const SystemSecurity = () => {
  const backupHistory = [
    { type: "Database", dateTime: "Oct 15, 2023 02:30 AM", size: "235 MB", status: "Completed" },
    { type: "Files", dateTime: "Oct 14, 2023 03:15 AM", size: "1.2 GB", status: "Completed" },
    { type: "Cloud Sync", dateTime: "Oct 15, 2023 05:45 AM", size: "1.4 GB", status: "Completed" }
  ];

  const generatedCodes = [
    "COUP-7A7B9C8D",
    "COUP-3F2F1D4C",
    "COUP-5G8H7J8K",
    "COUP-9L0M1N2P",
    "COUP-3Q4R5S6T"
  ];

  const recentCodes = [
    { type: "Coupon Code", generatedOn: "Oct 15, 2023 9:30 AM", quantity: "50", format: "COUP-XXXXXXX" },
    { type: "Product ID", generatedOn: "Oct 14, 2023 03:15 PM", quantity: "15", format: "PROD-XXXXXX" },
    { type: "Gift Card", generatedOn: "Oct 12, 2023 09:45 AM", quantity: "25", format: "GIFT-XXXXXXX" }
  ];
  return (
    <section className=" mx-auto space-y-6">
      {/* Backup & Security Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Backup & Security</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
            <Plus className="w-4 h-4" />
            Create Backup
          </button>
        </div>

        {/* Backup Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Database Backup */}
          <div className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
            <div className="flex justify-center mb-4">
              <Database className="w-12 h-12 text-teal-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Database Backup</h3>
            <p className="text-sm text-gray-600 mb-4">Last backup: Today, 02:30 AM</p>
            <button className="px-4 py-2 text-teal-600 border border-teal-600 rounded-lg hover:bg-teal-50 transition-colors text-sm">
              Run Now
            </button>
          </div>

          {/* File Backup */}
          <div className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
            <div className="flex justify-center mb-4">
              <HardDrive className="w-12 h-12 text-teal-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">File Backup</h3>
            <p className="text-sm text-gray-600 mb-4">Last backup: Yesterday, 03:15 AM</p>
            <button className="px-4 py-2 text-teal-600 border border-teal-600 rounded-lg hover:bg-teal-50 transition-colors text-sm">
              Run Now
            </button>
          </div>

          {/* Cloud Backup */}
          <div className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
            <div className="flex justify-center mb-4">
              <Cloud className="w-12 h-12 text-teal-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Cloud Backup</h3>
            <p className="text-sm text-gray-600 mb-4">Last sync: Today, 05:45 AM</p>
            <button className="px-4 py-2 text-teal-600 border border-teal-600 rounded-lg hover:bg-teal-50 transition-colors text-sm">
              Run Now
            </button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-800">Security Settings</h3>

          {/* Two-Factor Authentication */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Two-Factor Authentication
            </label>
            <input
              type="text"
              readOnly
              value="Enabled for all admins"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
            />
          </div>

          {/* Password Policy */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Password Policy
            </label>
            <input
              type="text"
              readOnly
              value="Strong (minimum 12 characters, special chars)"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
            />
          </div>

          {/* Login Attempts */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Login Attempts
            </label>
            <input
              type="number"
              value="5"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            />
            <p className="text-xs text-gray-600 mt-1">Number of failed login attempts before lockout</p>
          </div>

          {/* Save Button */}
          <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
            Save
          </button>
        </div>
        {/* Backup History Section */}
        <div className="bg-white mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Backup History</h2>
            <button className="flex items-center gap-2 px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Backup History Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Backup Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date & Time</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Size</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {backupHistory.map((backup, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-800">{backup.type}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{backup.dateTime}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{backup.size}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {backup.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1.5 text-gray-600 hover:text-teal-600 hover:bg-gray-100 rounded transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>


      {/* ID & Code Generation Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">ID & Code Generation</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
            <Plus className="w-4 h-4" />
            Create Campaign
          </button>
        </div>

        <div className="space-y-6">
          {/* Code Generation Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Code Type */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Code Type
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
                <option>Coupon Code</option>
                <option>Product ID</option>
                <option>Gift Card</option>
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Quantity
              </label>
              <input
                type="number"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter quantity"
              />
            </div>

            {/* Prefix */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Prefix
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter prefix"
              />
            </div>

            {/* Suffix */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Suffix
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter suffix"
              />
            </div>

            {/* Length */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Length
              </label>
              <input
                type="number"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter length"
              />
            </div>

            {/* Character Set */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Character Set
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter character set"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
              Generate Codes
            </button>
            <button className="px-6 py-2 text-teal-600 border border-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
              Export as CSV
            </button>
          </div>
        </div>
        {/* Generated Codes Preview Section */}
        <div className="bg-white mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Generated Codes Preview</h2>
            <button className="flex items-center gap-2 px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
              <Copy className="w-4 h-4" />
              Copy All
            </button>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            {generatedCodes.map((code, index) => (
              <div key={index} className="text-gray-800 font-mono text-sm py-1">
                {code}
              </div>
            ))}
          </div>
        </div>

        {/* Recently Generated Codes Section */}
        <div className="bg-white mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Recently Generated Codes</h2>
            <button className="flex items-center gap-2 px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Recently Generated Codes Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Code Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Generated On</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Quantity</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Format</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentCodes.map((code, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-800">{code.type}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{code.generatedOn}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{code.quantity}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 font-mono">{code.format}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1.5 text-gray-600 hover:text-teal-600 hover:bg-gray-100 rounded transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </section>
  )
}

export default SystemSecurity