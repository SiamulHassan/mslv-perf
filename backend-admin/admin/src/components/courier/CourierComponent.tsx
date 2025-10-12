import { BarChart3, ClipboardCheck, DollarSign, FileText, MapPin, PieChart, RotateCcw, TrendingUp, Truck, UserPlus } from 'lucide-react';
import React from 'react'

type Props = {}

const CourierComponent = (props: Props) => {

  const quickActions = [
    { label: "Courier List", icon: Truck, bgColor: "bg-blue-50", iconColor: "text-blue-500", borderColor: "border-blue-200" },
    { label: "Add / Edit Courier", icon: UserPlus, bgColor: "bg-green-50", iconColor: "text-green-500", borderColor: "border-green-200" },
    { label: "Assign To Orders", icon: ClipboardCheck, bgColor: "bg-orange-50", iconColor: "text-orange-500", borderColor: "border-orange-200" },
    { label: "Order Tracking", icon: MapPin, bgColor: "bg-pink-50", iconColor: "text-pink-500", borderColor: "border-pink-200" },
    { label: "Return / Failed", icon: RotateCcw, bgColor: "bg-teal-50", iconColor: "text-teal-500", borderColor: "border-teal-200" },
    { label: "Settlement", icon: FileText, bgColor: "bg-purple-50", iconColor: "text-purple-500", borderColor: "border-purple-200" },
    { label: "Reports", icon: BarChart3, bgColor: "bg-green-50", iconColor: "text-green-500", borderColor: "border-green-200" },
    { label: "Due Amount", icon: DollarSign, bgColor: "bg-yellow-50", iconColor: "text-yellow-600", borderColor: "border-yellow-200" }
  ];

  const statsCards = [
    {
      title: "Active Deliveries",
      value: "4,821",
      icon: TrendingUp,
      iconColor: "text-green-500",
      trend: true
    },
    {
      title: "Pending Settlements",
      value: "$1,25,000",
      icon: BarChart3,
      iconColor: "text-orange-500",
      chart: true
    },
    {
      title: "On-Time Delivery Rate",
      value: "90.5%",
      icon: PieChart,
      iconColor: "text-purple-500",
      progress: true
    }
  ];

  const couriers = [
    { name: "Pathao", logo: "🔴", orders: "10,000", cod: "৳ 9,99,999", due: "৳ 9,99,999", rate: "99.5%" },
    { name: "Steadfast", logo: "✅", orders: "10,000", cod: "৳ 9,99,999", due: "৳ 9,99,999", rate: "99.5%" },
    { name: "REDX", logo: "🔴", orders: "10,000", cod: "৳ 9,99,999", due: "৳ 9,99,999", rate: "99.5%" },
    { name: "Carrybee", logo: "🐝", orders: "10,000", cod: "৳ 9,99,999", due: "৳ 9,99,999", rate: "99.5%" },
    { name: "eCourier", logo: "🟣", orders: "10,000", cod: "৳ 9,99,999", due: "৳ 9,99,999", rate: "99.5%" },
    { name: "Delivery Tiger", logo: "🐅", orders: "10,000", cod: "৳ 9,99,999", due: "৳ 9,99,999", rate: "99.5%" },
    { name: "Sundarban", logo: "🦌", orders: "10,000", cod: "৳ 9,99,999", due: "৳ 9,99,999", rate: "99.5%" }
  ];


  return (
    <section className=" mx-auto">
      {/* Quick Action Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {quickActions.map((action, index) => {
          const IconComponent = action.icon;
          return (
            <div
              key={index}
              className={`shadow-md bg-white rounded-xl p-4 hover:shadow-md transition-all cursor-pointer`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-sm font-medium text-gray-800 px-6 py-2 border-2 ${action.borderColor} ${action.bgColor} rounded-full`}>{action.label}</span>
                <div className={`w-9 h-9 ${action.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <IconComponent className={`w-5 h-5 ${action.iconColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats Cards */}
      <div className="flex items-center gap-4 my-15">
        {statsCards.map((stat, index) => {
          return (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 w-[300px]">
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className="flex-shrink-0">
                  {stat.trend && (
                    <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
                      <path d="M8 32L16 24L24 28L40 12" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {stat.chart && (
                    <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
                      <rect x="8" y="28" width="6" height="12" fill="#fb923c" rx="2" />
                      <rect x="18" y="20" width="6" height="20" fill="#fb923c" rx="2" />
                      <rect x="28" y="24" width="6" height="16" fill="#fb923c" rx="2" />
                      <rect x="38" y="16" width="6" height="24" fill="#fb923c" rx="2" />
                    </svg>
                  )}
                  {stat.progress && (
                    <svg className="w-12 h-12" viewBox="0 0 48 48">
                      <circle cx="24" cy="24" r="18" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                      <circle cx="24" cy="24" r="18" fill="none" stroke="#a855f7" strokeWidth="4"
                        strokeDasharray="113" strokeDashoffset="11.3" strokeLinecap="round"
                        transform="rotate(-90 24 24)" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Courier Overview */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Courier Overview</h2>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-4 px-4 text-sm font-semibold text-gray-700">Courier</th>
                <th className="text-center py-4 px-4 text-sm font-semibold text-gray-700">Delivered Orders</th>
                <th className="text-center py-4 px-4 text-sm font-semibold text-gray-700">COD Amount</th>
                <th className="text-center py-4 px-4 text-sm font-semibold text-gray-700">Due Amount</th>
                <th className="text-center py-4 px-4 text-sm font-semibold text-gray-700">Delivery Rate</th>
              </tr>
            </thead>
            <tbody>
              {couriers.map((courier, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{courier.logo}</span>
                      <span className="font-medium text-gray-800">{courier.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center text-gray-700">{courier.orders}</td>
                  <td className="py-4 px-4 text-center text-gray-700">{courier.cod}</td>
                  <td className="py-4 px-4 text-center text-gray-700">{courier.due}</td>
                  <td className="py-4 px-4 text-center text-gray-700">{courier.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default CourierComponent