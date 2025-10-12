'use client';
import React from 'react';
import { Copy, Eye, FileEdit, FileText, Users, UserX } from 'lucide-react';
import { PermissionGurd } from '@/components/reusableComponents';
import CmsEditItemsComponent from './CmsEditItemsComponent';
import Link from 'next/link';

const CmsComponent = () => {

  const statsData = [
    {
      id: 1,
      value: 42,
      label: 'Active Pages',
      icon: Users,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-500'
    },
    {
      id: 2,
      value: 12,
      label: 'Blog Post',
      icon: FileText,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-500'
    },
    {
      id: 3,
      value: 3,
      label: 'Page Views',
      icon: Eye,
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-500'
    },
    {
      id: 4,
      value: 9,
      label: 'Inactive Page',
      icon: UserX,
      bgColor: 'bg-pink-100',
      iconColor: 'text-pink-500'
    }
  ];

  return (
    <PermissionGurd permission={['cms']}>
      <div className='min-h-screen space-y-4'>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat) => {
            const Icon = stat.icon;
            return (
              <ul key={stat.id} className="bg-white rounded-lg shadow-sm p-6">
                <li className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                </li>
              </ul>
            );
          })}
        </div>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Page Management */}
          <Link href={'/cms/page-management'} className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-gray-800 bg-blue-100 px-6 py-2 rounded-full">Page Management</span>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileEdit className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </Link>

          {/* Blog Management */}
          <Link href={'/cms/blog-management'} className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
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

        <CmsEditItemsComponent />
      </div>
    </PermissionGurd>
  );
};

export default CmsComponent;
