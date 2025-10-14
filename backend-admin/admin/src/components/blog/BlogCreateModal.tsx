'use client';

import dynamic from 'next/dynamic';
import React, { useRef, useState, useEffect } from 'react';
import {
  useEditBlogMutation,
  useAddBlogMutation,
  useGetByIdQuery,
  useUploadFileMutation,
  useDeleteFileMutation,
} from '@/app/store/services/commonApi';
import { Bounce, toast } from 'react-toastify';
import { CategoryImageUpload } from '../category-modal';

const CustomEditor = dynamic(() => import('../reusableComponents/CustomEditor'), { ssr: false });

type Props = {
  id?: string;
  setShowModal?: any;
};
 
const BlogCreateModal = ({ id, setShowModal }: Props) => {
  const { data: getBlogById, isLoading } = useGetByIdQuery({ path: 'blogs', id }, { skip: !id });
  const [editBlog] = useEditBlogMutation();
  const [createBlog] = useAddBlogMutation();
  const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
  const [deleteFile] = useDeleteFileMutation();
  const imageFileRef = useRef<HTMLInputElement | null>(null);

  const [blogChanges, setBlogChanges] = useState<{ title: string; content: string; image: string }>({
    title: '',
    content: '',
    image: '',
  });

  // Populate blogChanges if id passes and data is fetched
  useEffect(() => {
    if (id && getBlogById) {
      setBlogChanges({
        title: getBlogById.title || '',
        content: getBlogById.content || '',
        image: getBlogById.image || '',
      });
    }
  }, [id, getBlogById]);

  /** Save blog */
  const handleSave = async () => {
    try {
      let response;
      if (id && getBlogById) {
        response = await editBlog({ id: getBlogById.id, body: blogChanges }).unwrap();
      } else {
        if (!blogChanges.title && !blogChanges.content && !blogChanges.image) {
          toast.info('Please add title, content or image.', { theme: 'dark', transition: Bounce });
          return;
        }
        response = await createBlog(blogChanges).unwrap();
        setBlogChanges({ title: '', content: '', image: '' });
      }

      toast.success(response.message || 'Saved successfully!', { theme: 'dark', transition: Bounce });
    } catch (error) {
      console.error(error);
      toast.error('Failed to save changes.');
    }
  };

  /** Image upload */
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    const file = files[0];

    if (file.size > 5 * 1024 * 1024) return toast.error('File size exceeds 5MB.');
    if (!file.type.startsWith('image/')) return toast.error('Please upload an image file.');

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'blogImg/');
      const response = await uploadFile(formData).unwrap();
      const imageUrl = decodeURIComponent(response.data?.url);

      setBlogChanges(prev => ({ ...prev, image: imageUrl }));
    } catch (error: any) {
      console.error(error);
      toast.error(error?.data?.message || 'Failed to upload image.');
    } finally {
      if (imageFileRef.current) imageFileRef.current.value = '';
    }
  };

  /** Remove image */
  const handleImageRemove = async () => {
    const oldImage = blogChanges.image;
    if (!oldImage) return;
    setBlogChanges(prev => ({ ...prev, image: '' }));
    try {
      const key = oldImage.split('/').pop();
      if (key) await deleteFile(key).unwrap();
      toast.success('Image removed successfully.', { theme: 'dark' });
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to delete image.');
    }
  };

  if (id && isLoading) return <div className="fixed inset-0 flex justify-center items-center bg-insetBgColor">Loading...</div>;

  return (
    <section className="fixed inset-0 bg-insetBgColor flex justify-center items-center h-[100dvh] z-[100] overflow-auto p-4">
      <div className="bg-box px-10 py-6 rounded-2xl w-full max-w-4xl">
        <CategoryImageUpload
          label="Blog Image"
          type="image"
          fileRef={imageFileRef}
          imageUrl={blogChanges.image}
          isUploading={isUploadingFile}
          onUpload={handleImageUpload}
          onRemove={handleImageRemove}
        />

        <div className="py-2 text-primaryTextColor rounded-sm block mt-3">
          <span className="font-medium">Title</span>
          <input
            type="text"
            value={blogChanges.title}
            onChange={e => setBlogChanges(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter title..."
            className="w-full mt-2 px-3 py-2 border rounded-md"
          />
        </div>

        <div className="py-2 text-primaryTextColor rounded-sm block">
          <span className="font-medium">Content</span>
          <div className="editor-wrapper mt-2">
            <CustomEditor
              value={blogChanges.content}
              onChange={value => setBlogChanges(prev => ({ ...prev, content: value }))}
              placeholder="Enter content..."
            />
          </div>
        </div>

        <div className="flex gap-2 justify-end mt-4">
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 w-[150px] text-xl text-white rounded-lg cursor-pointer"
          >
            {id ? 'Update' : 'Create'}
          </button>

          <button
            onClick={() => setShowModal(false)}
            className="px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 w-[150px] text-xl text-white rounded-lg cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogCreateModal;
