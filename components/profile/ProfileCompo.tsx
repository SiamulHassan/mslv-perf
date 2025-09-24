'use client'
import React, { useEffect, useState } from 'react'
import { ProfileInfo, ProfileUserOrders } from '@/components/profile';

const ProfileCompo = () => {

  const [id, setId] = useState("")

  useEffect(() => {
    if (typeof window !== "undefined") {
      const id = localStorage.getItem("id");
      if (id) {
        setId(id);
      }
    }
  }, []);

  return (
    <div className="py-10 w-full mx-auto">
      {/* Profile Section */}
      <ProfileInfo id={id} />

      {/* Order History Section */}
      <ProfileUserOrders id={id} />
    </div>
  )
}

export default ProfileCompo