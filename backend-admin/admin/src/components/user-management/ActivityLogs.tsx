
const ActivityLogs = () => {

  const activities = [
    { user: "Rahim Islam", activity: "Create Role", detailed: "Created vendor role", time: "2 hours ago" },
    { user: "Karim Ahmed", activity: "Change Permissions", detailed: "Updated admin role permissions", time: "8 hours ago" },
    { user: "Rahim Islam", activity: "Edit Role", detailed: "Updated moderator role details", time: "1 day ago" },
    { user: "Salma Khatun", activity: "Delete Role", detailed: "Deleted trial role", time: "2 days ago" }
  ];

  return (
    <section className="bg-white rounded-b-lg p-6 rounded-xl shadow-md" >
      <h2 className="text-xl font-semibold text-gray-800 pb-6 border-b-2 border-gray-300">System activity log</h2>

      {/* Activity Table */}
      <div className="overflow-x-auto mt-6">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4 text-left font-normal text-xl text-gray-700">User</th>
              <th className="px-6 py-4 text-left font-normal text-xl text-gray-700">Activity</th>
              <th className="px-6 py-4 text-left font-normal text-xl text-gray-700">Detailed</th>
              <th className="px-6 py-4 text-left font-normal text-xl text-gray-700">Time</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity, index) => (
              <tr key={index} className="border-b-2 border-gray-300">
                <td className="px-6 py-4 text-sm text-gray-800 font-medium">{activity.user}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{activity.activity}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{activity.detailed}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{activity.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ActivityLogs