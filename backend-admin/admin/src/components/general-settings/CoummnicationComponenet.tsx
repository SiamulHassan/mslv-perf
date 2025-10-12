import { Edit2, Filter, MessageSquare, Plus, Trash2 } from "lucide-react"

const CoummnicationComponenet = () => {

  const campaigns = [
    {
      name: "Summer Sale Announcement",
      sent: "Oct 18, 2023",
      recipients: "12,458",
      openRate: "24.8%",
      clickRate: "8.2%",
      status: "Completed"
    },
    {
      name: "New Collection Preview",
      sent: "Oct 10, 2023",
      recipients: "9,342",
      openRate: "22.1%",
      clickRate: "7.1%",
      status: "Completed"
    },
    {
      name: "Abandoned Cart Reminder",
      sent: "Oct 5, 2023",
      recipients: "1,245",
      openRate: "38.7%",
      clickRate: "15.4%",
      status: "Completed"
    }
  ];

  return (
    <div className="mx-auto space-y-6">
      {/* Email & SMS Campaigns Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Email & SMS Campaigns</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
            <Plus className="w-4 h-4" />
            Create Campaign
          </button>
        </div>

        <div className="space-y-6">
          {/* Campaign Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Campaign Name */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Campaign Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Enter campaign name"
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Target Audience
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="Select audience"
              />
            </div>
          </div>

          {/* Message Subject */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Message Subject
            </label>
            <input
              type="text"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
              placeholder="Enter message subject"
            />
          </div>

          {/* Message Content */}
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Message Content
            </label>
            <textarea
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none"
              placeholder="Enter your message content..."
            ></textarea>
          </div>

          {/* Schedule Send and Channel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Schedule Send */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Schedule Send
              </label>
              <input
                type="datetime-local"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                placeholder="mm/dd/yyyy ---- --"
              />
            </div>

            {/* Channel */}
            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                Channel
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none appearance-none bg-white">
                <option>Email</option>
                <option>SMS</option>
                <option>Both</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
              Save Campaign
            </button>
            <button className="px-6 py-2 text-teal-600 border border-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
              Send Test Message
            </button>
          </div>
        </div>
      </div>

      {/* Recent Campaigns Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Recent Campaigns</h2>
          <button className="flex items-center gap-2 px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        {/* Campaigns Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Campaign Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Sent</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Recipients</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Open Rate</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Click Rate</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">{campaign.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{campaign.sent}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{campaign.recipients}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{campaign.openRate}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{campaign.clickRate}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {campaign.status}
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

      {/* Chat Settings Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Chat Settings</h2>

        <div className="space-y-6 w-full lg:w-[700px]">
          {/* WhatsApp */}
          <ul className="flex items-start gap-8">
            <li className="flex items-center gap-3 mb-3">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <label className="text-sm font-medium text-gray-800">WhatsApp</label>
            </li>
            <li>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none mb-3"
                placeholder="Enter WhatsApp number or API key"
              />
              <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
                Send
              </button>

              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none my-3"
                placeholder="OTP"
              />
              <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
                Save
              </button>
            </li>
          </ul>

          {/* Messenger */}
          <ul className="flex items-start gap-8">
            <li className="flex items-center gap-3 mb-3">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <label className="text-sm font-medium text-gray-800">Messenger</label>
            </li>
            <li>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none mb-3"
                placeholder="Enter Messenger configuration"
              />
              <button className="px-6 py-2 text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors">
                Request Send
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default CoummnicationComponenet