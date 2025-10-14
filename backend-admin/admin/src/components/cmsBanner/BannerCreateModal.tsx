'use client'
import { useEffect, useRef, useState } from 'react';
import { CategoryImageUpload } from '../category-modal'
import { Bounce, toast } from 'react-toastify';
import { useDeleteFileMutation, usePostMutation, useUpdateByIdMutation, useUploadFileMutation } from '@/app/store/services/commonApi';
import { Hash, Link, Save, X } from 'lucide-react';

type Props = {
  setShowModal?: any;
  editBannerData?: any;
}

const BannerCreateModal = ({  setShowModal, editBannerData }: Props) => {

  const [createBannerMutation] = usePostMutation();
  const [updateBannerMutation] = useUpdateByIdMutation();
  const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
  const [deleteFile] = useDeleteFileMutation();
  const imageFileRef = useRef(null);

  const [formData, setFormData] = useState({
    image: '',
    link: '',
    priority: 1
  });

  // pre-fill when editing
  useEffect(() => {
    if (editBannerData) {
      setFormData({
        image: editBannerData.image || '',
        link: editBannerData.link || '',
        priority: editBannerData.priority || 1
      });
    } else {
      setFormData({ image: '', link: '', priority: 1 });
    }
  }, [editBannerData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target as any;
    if (name === 'image' && files?.[0]) {
      setFormData((prev) => ({ ...prev, image: files[0] })); // file upload
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: name === 'priority' ? parseInt(value) || 1 : value,
      }));
    }
  };

  // Image upload handlers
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
      formData.append('folder', `homeBanner/`);
      const response = await uploadFile(formData).unwrap();
      const imageUrl = decodeURIComponent(response.data?.url);
      if (!imageUrl) throw new Error('Invalid image URL received from server');
      setFormData(prev => ({
        ...prev,
        ['image']: imageUrl,
      }));
    } catch (error: any) {
      console.error(`Failed to upload`, error);
    }
  };

  const handleImageRemove = async () => {
    const imageUrl = formData.image;
    if (!imageUrl) return;
    setFormData(prev => ({ ...prev, image: null }));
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

  const createBanner = async () => {
    try {
      await createBannerMutation({ path: 'home-banners', body: formData }).unwrap();
      setShowModal(false);
    } catch (err) {
      console.error('Create error:', err);
    }
  };

  const updateBanner = async () => {
    try {
      const res = await updateBannerMutation({
        path: 'home-banners',
        id: editBannerData.id,   // 👈 important
        body: formData
      }).unwrap();
      console.log(res);
      setShowModal(false);
    } catch (err) {
      console.error('Update error:', err);
    }
  };

  return (
    <div className="fixed inset-0 bg-insetBgColor bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-box rounded-lg shadow-xl max-w-md w-full">
        <div className="flex justify-between items-center p-6 border-b border-commonBorderColor">
          <h3 className="text-lg font-semibold text-primaryTextColor">
            {editBannerData ? 'Edit Banner' : 'Create New Banner'}
          </h3>
          <button
            onClick={() => setShowModal(false)}
            className="p-2 text-gray-400 hover:text-primaryTextColor hover:bg-gray-100 rounded-lg cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            <div>
              {/* Image Upload */}
              <CategoryImageUpload
                key={`image-${formData.image || 'empty'}`}
                label='Image'
                type='image'
                fileRef={imageFileRef}
                imageUrl={formData.image}
                isUploading={isUploadingFile}
                onUpload={handleImageUpload}
                onRemove={handleImageRemove}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-primaryTextColor mb-2">
                <Link size={16} />
                Link URL (optional)
              </label>
              <input
                type="url"
                name="link"
                value={formData.link}
                onChange={handleInputChange}
                placeholder="https://example.com/destination"
                className="w-full px-3 py-2 border border-commonBorderColor rounded-lg "
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-primaryTextColor mb-2">
                <Hash size={16} />
                Priority
              </label>
              <input
                type="number"
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                min="1"
                className="w-full px-3 py-2 border border-commonBorderColor rounded-lg "
              />
              <p className="text-xs text-gray-500 mt-1">
                Higher numbers appear first
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => (setShowModal(false), setFormData(editBannerData))}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={editBannerData ? updateBanner : createBanner}
              className="flex items-center gap-2 px-4 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white rounded-lg cursor-pointer"
            >
              <Save size={16} />
              {editBannerData ? 'Update Banner' : 'Create Banner'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BannerCreateModal