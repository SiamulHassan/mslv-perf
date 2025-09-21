'use client';
import React from 'react'
import { Package, Calendar, DollarSign } from "lucide-react";
import { Flex } from '@/components/reusables';
import { useGetAllQuery } from '@/store/services/commonApi';

const ProfileUserOrders = ({ id }: any) => {

  const { data } = useGetAllQuery({ path: 'orders' })
  console.log('data', data?.orders?.doc)
  console.log('id', id)
  // Sample order history data
  const orders = [
    {
      id: "ORD-001",
      date: "2024-09-15",
      items: ["Wireless Headphones", "Phone Case", "Screen Protector"],
      total: 149.99,
      status: "Delivered"
    },
    {
      id: "ORD-002",
      date: "2024-09-10",
      items: ["Gaming Mouse", "Keyboard", "Mouse Pad"],
      total: 89.99,
      status: "Delivered"
    },
    {
      id: "ORD-003",
      date: "2024-09-05",
      items: ["Laptop Stand", "USB-C Hub"],
      total: 75.50,
      status: "Shipped"
    },
    {
      id: "ORD-004",
      date: "2024-08-28",
      items: ["Bluetooth Speaker"],
      total: 59.99,
      status: "Delivered"
    },
    {
      id: "ORD-005",
      date: "2024-08-20",
      items: ["Power Bank", "Charging Cable", "Phone Holder"],
      total: 45.99,
      status: "Delivered"
    }
  ]

  const getStatusColor = (status: any) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Shipped":
        return "bg-blue-100 text-blue-800";
      case "Processing":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="flex items-center mb-6">
        <Package className="w-8 h-8 text-blue-600 mr-3" />
        <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
      </div>

      <div className="space-y-4">
        {orders?.map((order: any) => (
          <div key={order.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <Flex className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div className="flex items-center space-x-4">
                <h3 className="text-lg font-semibold text-gray-900">{order.id}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex items-center text-gray-600 mt-2 sm:mt-0">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(order.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </Flex>

            <div className="mb-4">
              <h4 className="font-medium text-gray-700 mb-2">Items:</h4>
              <div className="flex flex-wrap gap-2">
                {order.items.map((item: any, index: number) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center text-lg font-semibold text-gray-900">
                <DollarSign className="w-5 h-5 mr-1" />
                {order.total.toFixed(2)}
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {orders?.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-600">Your order history will appear here once you make your first purchase.</p>
        </div>
      )}
    </div>
  )
}

export default ProfileUserOrders