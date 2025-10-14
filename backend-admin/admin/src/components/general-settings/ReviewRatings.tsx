import { Download, Filter, Star } from "lucide-react";

const ReviewRatings = () => {

  const reviews = [
    {
      id: 1,
      name: "John Doe",
      date: "October 12, 2023",
      rating: 5,
      title: "Excellent product quality!",
      comment: "I'm very satisfied with my purchase. The product exceeded my expectations and the delivery was fast.",
      avatar: "JD",
      avatarBg: "bg-blue-500"
    },
    {
      id: 2,
      name: "Jane Smith",
      date: "October 14, 2023",
      rating: 4,
      title: "Good but could be better",
      comment: "The product is good but the sizing is a bit off. I would recommend sizing up when ordering.",
      avatar: "JS",
      avatarBg: "bg-red-400"
    },
    {
      id: 3,
      name: "Robert Johnson",
      date: "October 8, 2023",
      rating: 3,
      title: "Average product",
      comment: "The product looks okay but the material quality could be better for the price.",
      avatar: "RJ",
      avatarBg: "bg-purple-500"
    }
  ];

  const analyticsData = [
    { product: "T-shirt", totalReviews: 56, avgRating: 4.7, stars5: 42, stars4: 10, stars3: 3, stars2: 1, stars1: 0 },
    { product: "Hoodie", totalReviews: 38, avgRating: 4.3, stars5: 22, stars4: 10, stars3: 4, stars2: 1, stars1: 1 },
    { product: "Jacket", totalReviews: 45, avgRating: 4.5, stars5: 30, stars4: 8, stars3: 5, stars2: 2, stars1: 0 }
  ];

  return (
    <section className="mx-auto space-y-6 bg-white p-12 rounded-2xl shadow-xl">
      {/* Customer Reviews & Ratings Section */}
      <div className="">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Customer Reviews & Ratings</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
            <Download className="w-4 h-4" />
            Export Reports
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {reviews?.map((review) => (
            <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-[#fafafa]" >
              {/* Review Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 ${review.avatarBg} rounded-full flex items-center justify-center text-white font-semibold text-sm`}>
                  {review.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{review.name}</h3>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < review.rating ? 'fill-orange-400 text-orange-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Review Content */}
              <h4 className="font-semibold text-gray-800 mb-2">{review.title}</h4>
              <p className="text-sm text-gray-600 mb-4">{review.comment}</p>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  Approve
                </button>
                <button className="px-3 py-1.5 text-xs border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  Delete
                </button>
                <button className="px-3 py-1.5 text-xs border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  Reply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Analytics Section */}
      <div className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Review Analytics</h2>
          <button className="flex items-center gap-2 px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filter Results
          </button>
        </div>

        {/* Analytics Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Product</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Total Reviews</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Average Rating</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">5 Stars</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">4 Stars</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">3 Stars</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">2 Stars</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">1 Star</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.map((item, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">{item.product}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.totalReviews}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.avgRating}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.stars5}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.stars4}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.stars3}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.stars2}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 text-center">{item.stars1}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default ReviewRatings