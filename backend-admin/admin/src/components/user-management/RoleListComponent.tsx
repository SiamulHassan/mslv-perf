import { Edit2, Key, Plus, Trash2 } from "lucide-react"

const RoleListComponent = () => {

  const roles = [
    { name: "Super Admin", description: "All System Access", users: "2", status: "Active", bgColor: "bg-pink-100", textColor: "text-pink-600" },
    { name: "Admin", description: "Limit Admin Access", users: "8", status: "Active", bgColor: "bg-blue-100", textColor: "text-blue-600" },
    { name: "Moderator", description: "Content Moderation", users: "2", status: "Active", bgColor: "bg-orange-100", textColor: "text-orange-600" },
    { name: "Customer", description: "General user", users: "2", status: "Active", bgColor: "bg-cyan-100", textColor: "text-cyan-600" }
  ];


  return (
    <section className="bg-white rounded-lg shadow-sm p-6" >
      <div className="flex items-center justify-between pb-6 border-b-2 border-gray-300">
        <h2 className="text-xl font-semibold text-gray-800">Role List</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
          <Plus className="w-4 h-4" />
          Add Role
        </button>
      </div>

      {/* Role Table */}
      <div className="overflow-x-auto mt-6">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Role Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Description</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">User Number</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role, index) => (
              <tr key={index} className="border-b border-gray-300">
                <td className="px-6 py-4">
                  <span className={`inline-block px-4 py-2 rounded-full ${role.bgColor} ${role.textColor} font-medium text-sm`}>
                    {role.name}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{role.description}</td>
                <td className="px-6 py-4 text-center text-sm text-gray-700">{role.users}</td>
                <td className="px-6 py-4 text-center">
                  <span className="text-sm font-medium text-green-600">{role.status}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors">
                      <Key className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default RoleListComponent