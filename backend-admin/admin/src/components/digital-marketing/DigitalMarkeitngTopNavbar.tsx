"use client";
import { CalendarArrowUp, CirclePlus, Clock9, KeyRound, Menu, Plus, Tickets, TrafficCone } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation";


const DigitalMarkeitngTopNavbar = () => {
  const contatnt = [
    {
      id: 1,
      value: "5000",
      name: "Organic Traffic",
      icon: <TrafficCone className='text-[#53c1ea]' />,
      bgColor: "bg-[#e6f4fa]",
    },
    {
      id: 2,
      value: "12%",
      name: "Bonus Rate",
      icon: <Tickets className='text-[#5c90cc]' />,
      bgColor: "bg-[#e4eef9]",
    },
    {
      id: 3,
      value: "1000",
      name: "Follower Growth",
      icon: <CalendarArrowUp className='text-[#f49b32]' />,
      bgColor: "bg-[#ffefdd]",
    },
    {
      id: 4,
      name: "Page Views",
      value: "30000",
      icon: <Plus className='text-[#e72f84]' />,
      bgColor: "bg-[#faddeb]",
    },
  ]

  const links = [
    {
      id: 1,
      name: "Seo Settings",
      icon: <Menu />,
      link: "/digital-marketing"
    },
    {
      id: 2,
      name: "Analytic Tracking",
      icon: <CirclePlus />,
      link: "/digital-marketing/analytic-tracking"
    },
    {
      id: 3,
      name: "Social Media",
      icon: <KeyRound />,
      link: "/digital-marketing/social-media"
    },
    {
      id: 4,
      name: "Content Marketing",
      icon: <Clock9 />,
      link: "/digital-marketing/content-marketing"
    },
  ]

  const pathName = usePathname()

  return (
    <section>
      <div className="flex items-center justify-between">
        {
          contatnt?.map((items) => (
            <ul key={items.id} className="bg-white px-6 py-4 rounded-xl flex items-center gap-4 w-[350px] shadow-xl">
              <li className={`${items.bgColor} p-2 rounded-lg`}>
                {items.icon}
              </li>
              <li>
                <p className="text-2xl font-semibold">{items?.value}</p>
                <h3>{items.name}</h3>
              </li>
            </ul>
          ))
        }
      </div>

      <div className="my-10 flex items-center justify-between bg-white rounded-xl shadow-xl overflow-hidden">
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

export default DigitalMarkeitngTopNavbar