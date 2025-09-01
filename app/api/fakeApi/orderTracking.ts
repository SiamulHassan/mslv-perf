import { FaTruckMoving } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoHome } from "react-icons/io5";
import { MdDeliveryDining } from "react-icons/md";
import { TbPackages } from "react-icons/tb";

export const orderTrackData = [
    {
      id: 1,
      title: "Order Placed",
      date: "June 02th, 2025",
      icon: FaCartShopping,
      completed: true,
      active: false
    },
    {
      id: 2,
      title: "Order Packed",
      date: "June 02th, 2025",
      icon: TbPackages,
      completed: true,
      active: false
    },
    {
      id: 3,
      title: "In Transit",
      date: "June 02th, 2025",
      icon: FaTruckMoving,
      completed: true,
      active: true
    },
    {
      id: 4,
      title: "Out for delivery",
      date: "June 02th, 2025",
      icon: MdDeliveryDining,
      completed: false,
      active: false
    },
    {
      id: 5,
      title: "Delivered",
      date: "June 02th, 2025",
      icon: IoHome,
      completed: false,
      active: false
    }
  ];
