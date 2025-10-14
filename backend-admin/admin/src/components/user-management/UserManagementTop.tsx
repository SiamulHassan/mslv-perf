"use client";
import { CirclePlus, Clock9, Eye, FileText, KeyRound, Menu, Users, UserX } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const UserManagementTop = () => {

  const statsData = [
    {
      id: 1,
      value: 42,
      label: 'Total Roles',
      icon: Users,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-500'
    },
    {
      id: 2,
      value: 12,
      label: 'Total Users',
      icon: FileText,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-500'
    },
    {
      id: 3,
      value: 3,
      label: 'Activity Users',
      icon: Eye,
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-500'
    },
    {
      id: 4,
      value: 9,
      label: 'Inactive Users',
      icon: UserX,
      bgColor: 'bg-pink-100',
      iconColor: 'text-pink-500'
    }
  ];

  const links = [
    {
      id: 1,
      name: "Role List",
      icon: <Menu />,
      link: "/user-management"
    },
    {
      id: 2,
      name: "Add New Role",
      icon: <CirclePlus />,
      link: "/user-management/new-role"
    },
    {
      id: 3,
      name: "Permission",
      icon: <KeyRound />,
      link: "/user-management/permission"
    },
    {
      id: 4,
      name: "Activity Log",
      icon: <Clock9 />,
      link: "/user-management/activity"
    },
  ]

    const pathName = usePathname()

  return (
    <section>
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

      <div className="my-10 flex items-center bg-white rounded-xl shadow-md justify-between overflow-hidden">
        {
          links?.map((items) => (
            <Link
              href={items.link}
              key={items.id}
              className={`flex items-center gap-4 text-xl font-medium transition-colors py-5 w-[300px] justify-center ${pathName === items.link ? "border-b-2 text-navItemsEvents" : "text-gray-700 "
                }`}
            >
              {items.icon}
              <p>{items.name}</p>
            </Link>
          ))
        }
      </div>
    </section>
  )
}

export default UserManagementTop