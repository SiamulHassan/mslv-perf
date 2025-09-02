import { BiSolidDrink } from "react-icons/bi"
import { FiAward } from "react-icons/fi"
import { GiGraduateCap } from "react-icons/gi"
import { LuBookUser, LuMapPin } from "react-icons/lu"
import { PiOfficeChairLight, PiWineFill } from "react-icons/pi"

export const careerHead = {
  subtitle: "Join Us",
  title: "Careerly",
  description: "Work at the most dynamic agenct & unlock your true potential",
  button: "View Openings"
}

export const careerList = [
  {
    id: 1,
    careerTitle: "Product Developer",
    deadlineDate: "31st Dec 2023",
    vacancies: "No of vacancies: 2",
    applyLink: "/apply"
  },

  {
    id: 2,
    careerTitle: "Sewing Developer",
    deadlineDate: "31st Dec 2023",
    applyLink: "/apply"
  },

  {
    id: 3,
    careerTitle: "Quality Developer",
    deadlineDate: "21st June 2023",
    vacancies: "No of vacancies: 1",
    applyLink: "/apply"
  }
]

export const careerBottom = {
  description: "At Careerly we believe in working together and working hard. With over 800,000 happy clients, we are looking for dynamic and creative individuals who are willing to dedicate themselves to providing innovative products and services for our clients. Besides getting the opportunity to unlock your true potential, at Careerly you can also network with some of the most talented people in the industry, go on annual picnics outside the country and enjoy many other benefits by working with us.",
  benefits: [
    {
      title: "Large Beautiful Office",
      description: "Enjoy a comfortable office environment with the most modern and stylish furnishing.",
      icon: PiOfficeChairLight
    },
    {
      title: "Great Co-Workers",
      description: "Work with some of the best talent in the industry and build strong networks with them.",
      icon: LuBookUser
    },
    {
      title: "Easy Location",
      description: "Commute easily to work at your convenience and enjoy compensation for transport costs.",
      icon: LuMapPin
    },
    {
      title: "Education Opportunities",
      description: "Get resources for developing your skills and knowledge to kickstart your career.",
      icon: GiGraduateCap
    },
    {
      title: "Free Lunch & Snacks",
      description: "Enjoy free delicious meals prepared by our trusted vendors for lunch and for snacks.",
      icon: PiWineFill
    },
    {
      title: "Performance Award",
      description: "Get awarded for better performance every 6 months and be recognized for your work.",
      icon: FiAward
    }
  ]
}

export const careerPageCounter = [
  {
    title : "TEAM MEMBERS",
    number : '50+'
  },

  {
    title : "TOTAL PRODUCTS",
    number : "30+"
  },

  {
    title : "HAPPY USERS",
    number : "600,000+"
  },

  {
    title : "HAPPY MOMENTS",
    number : '25K'
  }
]