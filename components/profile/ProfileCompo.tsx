'use client'
import React, { useEffect, useState } from 'react'
import { ProfileInfo, ProfileUserOrders } from '@/components/profile';
import { useRouter } from 'next/navigation';

const ProfileCompo = () => {

  const [id, setId] = useState("")

  const router = useRouter()

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedId = localStorage.getItem("id");
      if (storedId) {
        setId(storedId);
      } else {
        // ✅ Redirect to login if id is missing
        router.replace("/login");
      }
    }
  }, [router]);

  // Optional: render nothing until we know the id
  if (!id) return null;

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