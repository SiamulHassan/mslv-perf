import { Pencil, Trash } from "lucide-react";

const ContentMarketing = () => {
  const posts = [
    {
      title: "10 Tips for Better Online Shopping",
      category: "Shopping Tips",
      date: "15 June, 2026",
      status: "Published",
    },
    {
      title: "Summer Fashion Trends 2023",
      category: "Fashion",
      date: "23 January, 2025",
      status: "Published",
    },
    {
      title: "How to Choose the Right Electronics",
      category: "Clothes",
      date: "22 December, 2025",
      status: "Draft",
    },
    {
      title: "10 Tips for Better Online Shopping",
      category: "Shopping Tips",
      date: "15 June, 2026",
      status: "Published",
    },
    {
      title: "Summer Fashion Trends 2023",
      category: "Fashion",
      date: "23 January, 2025",
      status: "Published",
    },
    {
      title: "How to Choose the Right Electronics",
      category: "Clothes",
      date: "22 December, 2025",
      status: "Draft",
    },
  ];
  return (
    <div className="p-6">
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="p-6 border-b border-gray-300">
          <h1 className="text-2xl font-semibold">Content Marketing</h1>
        </div>

        <div className="overflow-x-auto p-6">
          <p className="text-gray-600 mt-1">Blog Post List</p>
          <p className="w-full h-[1px] bg-gray-300 my-4"></p>
          <table className="min-w-full text-sm text-left">
            <thead className="bg-background text-gray-600 text-sm uppercase">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post, idx) => (
                <tr
                  key={idx}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-gray-800 whitespace-nowrap">
                    {post.title}
                  </td>
                  <td className="px-6 py-4">{post.category}</td>
                  <td className="px-6 py-4">{post.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`${post.status === "Published"
                          ? "text-green-600"
                          : "text-red-500"
                        } font-medium`}
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex items-center justify-center gap-3">
                    <button className="text-gray-500 hover:text-blue-600">
                      <Pencil className="w-5 h-5" />
                    </button>
                    <button className="text-gray-500 hover:text-red-600">
                      <Trash className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center p-4 text-sm text-gray-500">
          <span>Showing 1 of 5</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border rounded bg-gray-100">1</button>
            <button className="px-3 py-1 border rounded hover:bg-gray-100">
              2
            </button>
            <button className="px-3 py-1 border rounded hover:bg-gray-100">
              3
            </button>
            <button className="px-3 py-1 border rounded hover:bg-gray-100">
              4
            </button>
            <button className="px-3 py-1 border rounded hover:bg-gray-100">
              5
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentMarketing