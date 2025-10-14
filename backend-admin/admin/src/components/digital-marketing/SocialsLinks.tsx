"use client"
import { useGetAllQuery, usePostMutation, useUpdateByIdMutation } from '@/app/store/services/commonApi';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import React, { useState } from 'react'
import { BsThreads, BsTiktok } from 'react-icons/bs';

const SocialsLinks = () => {
  const { data } = useGetAllQuery({ path: 'websettings' });
  const [editSocials] = useUpdateByIdMutation();
  const [createSocials] = usePostMutation();
  const [isSharingEnabled, setIsSharingEnabled] = useState(true);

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
    thread: ""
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

  const socialMediaConfig = [
    { name: "facebook", icon: Facebook, color: "text-blue-600" },
    { name: "instagram", icon: Instagram, color: "text-pink-600" },
    { name: "youtube", icon: Youtube, color: "text-red-600" },
    { name: "linkedin", icon: Linkedin, color: "text-blue-700" },
    {
      name: "tiktok",
      icon: BsTiktok,
      color: "text-gray-900"
    },
    {
      name: "thread",
      icon: BsThreads,
      color: "text-gray-900"
    },
  ];

  return (
    <div className="rounded-lg p-8 bg-box shadow-md">
      <h1 className='font-semibold text-2xl pb-6 border-b-2 border-gray-300 '>Social Media Integration</h1>
      <h2 className="text-xl font-bold my-8">SHOP SOCIALS</h2>
      <div className="grid grid-cols-1 gap-4">
        {socialMediaConfig.map((field, i) => {
          const IconComponent = field.icon;

          return (
            <div key={i} className="flex gap-2 items-center">
              <label className="w-[30px]"><IconComponent /></label>
              <input
                type="text"
                placeholder={field.name}
                name={field.name}
                value={
                  isEditingSocials
                    ? formData[field.name as keyof typeof formData] || ""
                    : data?.settings?.[0]?.[field.name] || ""
                }
                onChange={handleChange}
                className="border rounded p-2 w-full"
                disabled={!isEditingSocials}
              />
            </div>
          )
        })}
      </div>

      <div className='my-10'>
        <h3 className="font-semibold text-gray-800 mb-4 text-2xl">Social Sharing Buttons</h3>
        <span className="text-base text-gray-700">Enable Social Sharing Buttons</span>
        <div className='flex items-center'>
          <div className="flex flex-col items-start p-4 gap-5 w-fit">
            <button
              onClick={() => setIsSharingEnabled(!isSharingEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2
               ${isSharingEnabled ? 'bg-teal-600' : 'bg-gray-300'}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform 
               ${isSharingEnabled ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>
          {isSharingEnabled && (
            <p className="text-sm text-gray-600">Enabled</p>
          )}
        </div>
      </div>

      {/* Social Feed Integration */}
      <div>
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Social Feed Integration</h3>
        <div className="space-y-4 mt-10">
          {/* Facebook */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Facebook</label>
            <input
              type="text"
              placeholder="Facebook Access Token"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            />
          </div>

          {/* LinkedIn */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
            <input
              type="text"
              placeholder="LinkedIn Access Token"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Instagram Feed */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Instagram Feed</label>
            <input
              type="text"
              placeholder="Instagram Access Token"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Threads */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Threads</label>
            <input
              type="text"
              placeholder="Threads Access Token"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-start gap-2 mt-8">
        {!isEditingSocials ? (
          <button
            onClick={handleEditSocials}
            className="px-4 py-2 bg-navItemsEvents text-box rounded cursor-pointer hover:bg-commonBtnBgHover"
          >
            {data?.settings?.length > 0 ? "Save Socaial Media Settings" : "Add"}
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
              className="px-4 py-2 bg-navItemsEvents text-white rounded cursor-pointer hover:bg-commonBtnBgHover"
            >
              Save Socaial Media Settings
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default SocialsLinks;
