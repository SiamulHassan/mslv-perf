import { Copy, Edit2, Eye, FileEdit, FileText, Plus, Trash2, Users, UserX } from 'lucide-react';
import Link from 'next/link';

const CmsBlogManagement = () => {

   const pages = [
    { name: "The Future of E-commerce", author: "Ahmend Rahman", date: "May 12, 2025", category: "Trends" },
    { name: "Product Photography Tips", author: "Farhana Islam", date: "May 8, 2025", category: "Tips" },
    { name: "Social Media Markeitng", author: "Rajib Hasan", date: "May 3, 2025", category: "Marketing" }
  ];
  
  return (
     <section className='min-h-screen space-y-4'>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Pages */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">42</div>
              <div className="text-sm text-gray-600">Active Pages</div>
            </div>
          </div>
        </div>

        {/* Blog Post */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">12</div>
              <div className="text-sm text-gray-600">Blog Post</div>
            </div>
          </div>
        </div>

        {/* Page Views */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Eye className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">3</div>
              <div className="text-sm text-gray-600">Page Views</div>
            </div>
          </div>
        </div>

        {/* Inactive Page */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <UserX className="w-6 h-6 text-pink-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">9</div>
              <div className="text-sm text-gray-600">Inactive Page</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 ">
        {/* Page Management */}
        <Link href="/cms/page-management" className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-gray-800 bg-blue-100 px-6 py-2 rounded-full">Page Management</span>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileEdit className="w-5 h-5 text-blue-500" />
            </div>
          </div>
        </Link>

        {/* Blog Management */}
        <Link href="/cms/blog-management" className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-gray-800 bg-green-100 px-6 py-2 rounded-full">Blog Management</span>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </Link>

        {/* All Page */}
        <Link href="/cms" className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-gray-800 bg-teal-100 px-6 py-2 rounded-full">All Page</span>
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Copy className="w-5 h-5 text-teal-500" />
            </div>
          </div>
        </Link>

        {/* Page Builder */}
        <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-gray-800 bg-purple-100 px-6 py-2 rounded-full">Page Builder</span>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileEdit className="w-5 h-5 text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Page Management Section */}
        <div className="bg-white rounded-lg shadow-sm mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6">
            <h2 className="text-xl font-semibold text-gray-800">Page Management</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
              <Plus className="w-4 h-4" />
              Add Page
            </button>
          </div>

          {/* Page Management Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Page Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Author</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800 font-medium">{page.name}</td>
                    <td className={`px-6 py-4 text-sm font-medium `}>
                      {page.author}
                    </td>
                    <td className={`px-6 py-4 text-sm font-medium `}>
                      {page.category}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{page.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button className="text-gray-400 hover:text-teal-600 transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-red-600 transition-colors">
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
    </section>
  )
}

export default CmsBlogManagement