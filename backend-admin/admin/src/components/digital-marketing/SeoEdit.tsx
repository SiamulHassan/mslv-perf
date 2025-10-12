"use client"
import {
  useDeleteFileMutation,
  useGetAllQuery,
  usePostMutation,
  useUpdateByIdMutation,
  useUploadFileMutation,
} from "@/app/store/services/commonApi";
import React, { useState, useEffect, useRef } from "react";
import { CategoryImageUpload } from "../category-modal";
import { Bounce, toast } from "react-toastify";

const SeoEdit = () => {
  const { data } = useGetAllQuery({ path: "websettings" });
  const [editSeo] = useUpdateByIdMutation();
  const [createSeo] = usePostMutation();
  const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
  const [deleteFile] = useDeleteFileMutation();
  const [isEditingSeo, setIsEditingSeo] = useState(false);
  const [formData, setFormData] = useState({
    metaImg: "",
    metaTitle: "",
    metaDescription: "",
  });

  const imageFileRef = useRef(null);

  // ✅ Load backend values on fetch
  useEffect(() => {
    if (data?.settings?.[0]) {
      setFormData({
        metaImg: data.settings[0].metaImg || "",
        metaTitle: data.settings[0].metaTitle || "",
        metaDescription: data.settings[0].metaDescription || "",
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
   const { name, value, files } = e.target as any;
    if (name === 'metaImg' && files?.[0]) {
      setFormData((prev) => ({ ...prev, metaImg: files[0] })); // file upload
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: name === 'priority' ? parseInt(value) || 1 : value,
      }));
    }
  };

  const handleEditSeo = () => {
    if (data?.settings?.[0]) {
      setFormData({
        metaImg: data.settings[0].metaImg || "",
        metaTitle: data.settings[0].metaTitle || "",
        metaDescription: data.settings[0].metaDescription || "",
      });
    }
    setIsEditingSeo(true);
  };

  const handleCancelSeo = () => {
    if (data?.settings?.[0]) {
      setFormData({
        metaImg: data.settings[0].metaImg || "",
        metaTitle: data.settings[0].metaTitle || "",
        metaDescription: data.settings[0].metaDescription || "",
      });
    }
    setIsEditingSeo(false);
  };

  const handleSaveSeo = async () => {
    try {
      if (data?.settings?.length > 0) {
        const res = await editSeo({
          path: "websettings",
          id: data.settings[0].id,
          body: formData,
        }).unwrap();
        console.log("✅ SEO updated:", res);
      } else {
        const res = await createSeo({
          path: "websettings",
          body: formData,
        }).unwrap();
        console.log("✨ SEO created:", res);
      }
      setIsEditingSeo(false);
    } catch (error) {
      console.error("❌ Error saving SEO:", error);
    }
  };

  const handleImageUpload = async (e: any) => {
    const files = e.target.files;
    console.log(files);
    if (!files || files.length === 0) return;
    const file = files[0];
    if (file.size > 5 * 1024 * 1024)
      return toast.error('File size exceeds 5MB.');
    if (!file.type.startsWith('image/'))
      return toast.error('Please upload an image file.');
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', `seoImg/`);
      const response = await uploadFile(formData).unwrap();
      const imageUrl = decodeURIComponent(response.data?.url);
      if (!imageUrl) throw new Error('Invalid image URL received from server');
      setFormData(prev => ({
        ...prev,
        metaImg: imageUrl,
      }));
    } catch (error: any) {
      console.error(`Failed to upload`, error);
    }
  };

  const handleImageRemove = async () => {
    const imageUrl = formData.metaImg;
    if (!imageUrl) return;
    setFormData(prev => ({ ...prev, metaImg: null }));
    // setIsDeleting('image');
    try {
      const key = imageUrl.split('/').pop();
      await deleteFile(key).unwrap();
      toast.success('Image removed successfully.', {
        position: "top-right",
        autoClose: 1000,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    } catch (error: any) {
      // console.error('Failed to delete image:', error);
      toast.error(error?.data?.message || 'Failed to delete image.');
      setFormData(prev => ({ ...prev, image: imageUrl }));
    }
  };

  return (
    <div className="mt-8 bg-box rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">SEO</h2>
      <div className="space-y-4">
        <div>
          <label className="font-medium">Meta Image</label>
          <div className="flex items-center gap-4 mt-2">
            <CategoryImageUpload
              key={`image-${formData.metaImg || 'empty'}`}
              label='Image'
              type='image'
              fileRef={imageFileRef}
              imageUrl={formData.metaImg}
              isUploading={isUploadingFile}
              onUpload={handleImageUpload}
              onRemove={handleImageRemove}
            />
            {isEditingSeo && (
              <button
                type="button"
                onClick={() => imageFileRef.current?.click()}
                className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200"
                disabled={isUploadingFile}
              >
                {isUploadingFile ? "Uploading..." : "Upload Image"}
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="font-medium">Meta Title</label>
          <input
            type="text"
            name="metaTitle"
            value={formData.metaTitle}
            onChange={handleChange}
            className="border rounded p-2 w-full"
            disabled={!isEditingSeo}
          />
        </div>

        <div>
          <label className="font-medium">Meta Description</label>
          <textarea
            name="metaDescription"
            value={formData.metaDescription}
            onChange={handleChange}
            className="border rounded p-2 w-full"
            disabled={!isEditingSeo}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-4">
        {!isEditingSeo ? (
          <button
            onClick={handleEditSeo}
            className="px-4 py-2 bg-commonBtnBg text-white rounded cursor-pointer hover:bg-commonBtnBgHover"
          >
            {data?.settings?.length > 0 ? "Edit" : "Add"}
          </button>
        ) : (
          <>
            <button
              onClick={handleCancelSeo}
              className="px-4 py-2 bg-gray-200 rounded cursor-pointer hover:bg-[#292929] hover:text-white"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveSeo}
              className="px-4 py-2 bg-commonBtnBg text-white rounded cursor-pointer hover:bg-commonBtnBgHover"
              disabled={isUploadingFile}
            >
              Save
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SeoEdit;
