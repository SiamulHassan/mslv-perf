"use client"
import { useGetAllQuery, usePostMutation, useUpdateByIdMutation } from '@/app/store/services/commonApi';
import React, { useState } from 'react'

const SocialsLinks = () => {
  const { data } = useGetAllQuery({ path: 'websettings' });
  const [editSocials] = useUpdateByIdMutation();
  const [createSocials] = usePostMutation();

  const [isEditingSocials, setIsEditingSocials] = useState(false);
  const [formData, setFormData] = useState({
    // website: "",
    facebook: "",
    instagram: "",
    // twitter: "",
    youtube: "",
    linkedin: "",
    // whatsapp: "",
    // daraz: "",
    tiktok: "",
    // telegram: "",
    thread : ""
  });

  const handleEditSocials = () => {
    if (data?.settings?.[0]) {
      setFormData({ ...data.settings[0] });
    }
    setIsEditingSocials(true);
  };

  const handleCancelSocials = () => {
    setIsEditingSocials(false);
  };

  const handleSaveSocials = async () => {
    try {
      if (data?.settings?.length > 0) {
        // Update existing socials
        const res = await editSocials({
          path: "websettings",
          id: data.settings[0].id,
          body: formData,
        }).unwrap();
        console.log("✅ Socials updated:", res);
      } else {
        // Create new socials
        const res = await createSocials({
          path: "websettings",
          body: formData,
        }).unwrap();
        console.log("✨ Socials created:", res);
      }

      setIsEditingSocials(false);
    } catch (error) {
      console.error("❌ Error saving socials:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="rounded-lg p-6 bg-box">
      <h2 className="text-xl font-bold mb-4">SHOP SOCIALS</h2>
      <div className="grid grid-cols-2 gap-4">
        {[
          // "website",
          "facebook",
          "instagram",
          // "twitter",
          "youtube",
          "linkedin",
          // "whatsapp",
          // "daraz",
          "tiktok",
          // "telegram",
          "thread"
        ].map((field) => (
          <div key={field} className="flex flex-col">
            <label className="font-medium capitalize">{field}</label>
            <input
              type="text"
              name={field}
              value={
                isEditingSocials
                  ? formData[field as keyof typeof formData] || ""
                  : data?.settings?.[0]?.[field] || ""
              }
              onChange={handleChange}
              className="border rounded p-2"
              disabled={!isEditingSocials}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-2 mt-4">
        {!isEditingSocials ? (
          <button
            onClick={handleEditSocials}
            className="px-4 py-2 bg-commonBtnBg text-box rounded cursor-pointer hover:bg-commonBtnBgHover"
          >
            {data?.settings?.length > 0 ? "Edit" : "Add"}
          </button>
        ) : (
          <>
            <button
              onClick={handleCancelSocials}
              className="px-4 py-2 bg-gray-200 rounded cursor-pointer hover:bg-[#292929] hover:text-white"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveSocials}
              className="px-4 py-2 bg-commonBtnBg text-white rounded cursor-pointer hover:bg-commonBtnBgHover"
            >
              Save
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default SocialsLinks;
