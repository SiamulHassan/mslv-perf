/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Plus,
  X
} from 'lucide-react';
import {
  useAddProductsMutation,
  useCreateProductMutation,
  useDeleteFileMutation,
  useGetByIdQuery,
  useUploadFileMutation,
} from '@/app/store/services/commonApi';
import { AllCategorySection, Measurment, OffersSection, ProductDetailsSection, ProductSkuSection, SizeSection } from '@/components';
import ProductDescription from '@/components/add-product/ProductDescription';
import { useRouter } from 'next/navigation';

type ProductForm = {
  weight: string;
  length: string;
  width: string;
  height: string;
  tags: string[];
  allTags: string;
  name: string;
  description: string;
  costPrice: number;
  regularPrice: number;
  sellPrice: number;
  images: string[];
  size: string;
  color: string;
  categoryId: string;
  subCategoryId?: string;
  isFeatured: boolean;
  coupons?: string;
  discount?: number;
  startDate?: string;
  endDate?: string;
  productCode: string;
  productStock: number;
  gender: string;
  shippingClass?: string;
  allowStock: boolean;
  lowStockAlert?: number;
  sizeChart?: any;
  status: 'draft' | 'published';
}

const AdminProductPage: React.FC<any> = ({ id }: any) => {

  const [createProductFromAdmin] = useAddProductsMutation()

  const route = useRouter()

  const [productForm, setProductForm] = useState<ProductForm>({
    name: '',
    description: '',
    costPrice: 0,
    regularPrice: 0,
    sellPrice: 0,
    images: [],
    categoryId: '',
    isFeatured: false,
    allowStock: true,
    status: 'draft',
    weight: '',
    length: '',
    width: '',
    height: '',
    tags: [],
    allTags: '',
    productCode: "",
    productStock: 0,
    gender: "",
    size: "",
    color: "",
    coupons: "",
    discount: 0,
    startDate: "",
    endDate: "",
    sizeChart: {}
  });

  // console.log(productForm)
  const handleCreateProduct = async (e: any) => {
    e.preventDefault();
    try {
      const response = await createProductFromAdmin(productForm).unwrap();
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  // console.log('product form data::', productForm);
  const [openSections, setOpenSections] = useState({
    productDetails: false,
    size: false,
    offers: false,
    allCategory: false,
    productSku: false,
    measurements: false,
  });

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{
    [key: string]: number;
  }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  // RTK Query hooks
  const { data: productData } = useGetByIdQuery({ path: 'products', id: id });

  // console.log('id product data', productData);
  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  // const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
  const [deleteFile] = useDeleteFileMutation();

  // Load product data if editing
  useEffect(() => {
    if (productData) {
      const product = productData;
      setProductForm({
        name: product.name || '',
        description: product.description || '',
        costPrice: product.costPrice || 0,
        regularPrice: product.regularPrice || 0,
        sellPrice: product.sellPrice || 0,
        images: product.images || [],
        size: product.size || '',
        color: product.color || '',
        categoryId: product.categoryId || '',
        subCategoryId: product.subCategoryId || '',
        isFeatured: product.isFeatured || false,
        coupons: product.coupons || '',
        discount: product.discount || 0,
        startDate: product.startDate
          ? new Date(product.startDate).toISOString().split('T')[0]
          : '',
        endDate: product.endDate
          ? new Date(product.endDate).toISOString().split('T')[0]
          : '',
        productCode: product.productCode || '',
        productStock: product?.productStock || 0,
        gender: product.gender || '',
        weight: product.weight || 0,
        length: product.length || '',
        width: product.width || '',
        height: product.height || '',
        tags: product.tags || [],
        shippingClass: product.shippingClass || '',
        allowStock: product.allowStock ?? true,
        lowStockAlert: product.lowStockAlert || 0,
        sizeChart: product.sizeChart || {},
        status: product.status || 'draft',
        allTags: ''
      });

      if (product.images && product.images.length > 0) {
        setSelectedImageIndex(0);
      }
    }
  }, [productData]);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleImageUpload = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;

      setIsUploading(true);

      try {
        const uploadPromises = Array.from(files).map(async (file, index) => {
          const formData = new FormData();
          formData.append('image', file);
          formData.append('folder', 'products');

          const uploadId = `upload-${Date.now()}-${index}`;
          setUploadProgress(prev => ({ ...prev, [uploadId]: 0 }));

          try {
            const response = await uploadFile(formData).unwrap();
            setUploadProgress(prev => ({ ...prev, [uploadId]: 100 }));
            console.log("Upload response:", response);
            return response.data.url;
          } catch (error) {
            console.error('Upload failed:', error);
            setUploadProgress(prev => ({ ...prev, [uploadId]: -1 }));
            return null;
          }
        });
        const uploadedUrls = await Promise.all(uploadPromises);
        const successfulUploads = uploadedUrls.filter(
          url => url !== null
        ) as string[];

        if (successfulUploads.length > 0) {
          setProductForm(prev => ({
            ...prev,
            images: [...prev.images, ...successfulUploads],
          }));

          // Set first uploaded image as selected if no images were previously selected
          if (productForm?.images.length === 0) {
            setSelectedImageIndex(0);
          }
        }
      } catch (error) {
        console.error('Upload process failed:', error);
      } finally {
        setIsUploading(false);
        setUploadProgress({});
      }
    },
    [uploadFile, productForm?.images?.length]
  );

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleImageUpload(e.target.files);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    handleImageUpload(files);
  };

  const removeImage = async (index: number) => {
    const imageUrl = productForm.images[index];

    try {
      // Extract key from URL for S3 deletion
      const urlParts = imageUrl.split('/');
      const key = urlParts[urlParts.length - 1];

      await deleteFile(key).unwrap();

      const newImages = productForm.images.filter((_, i) => i !== index);
      setProductForm(prev => ({
        ...prev,
        images: newImages,
      }));

      // Adjust selected index if necessary
      if (index === selectedImageIndex) {
        setSelectedImageIndex(0);
      } else if (index < selectedImageIndex) {
        setSelectedImageIndex(prev => prev - 1);
      }
    } catch (error) {
      console.error('Failed to delete image:', error);
    }
  };

  const handleSubmit = async (action: 'save' | 'publish') => {
    try {
      const productData = {
        ...productForm,
        status:
          action === 'publish' ? ('published' as const) : ('draft' as const),
        regularPrice: Number(productForm.regularPrice),
        sellPrice: Number(productForm.sellPrice),
        discount: productForm.discount ? Number(productForm.discount) : 0,
        producStock: productForm.productStock
          ? Number(productForm.productStock)
          : 0,
        weight: productForm.weight ? Number(productForm.weight) : 0,
        lowStockAlert: productForm.lowStockAlert
          ? Number(productForm.lowStockAlert)
          : 0,
        startDate: productForm.startDate
          ? new Date(productForm.startDate)
          : null,
        endDate: productForm.endDate ? new Date(productForm.endDate) : null,
      };

      // let response;
      // if (productId) {
      // 	console.log(productId)
      // 	response = await updateProduct({
      // 		id: productId,
      // 		product: productData,
      // 	}).unwrap();
      // } else {
      // 	response = await createProduct(productData).unwrap();
      // }
      const response = await createProduct(productData).unwrap();
      console.log(`Product ${action}d successfully:`, response);
      // You can add success notification here
    } catch (error) {
      console.error(`Failed to ${action} product:`, error);
      // You can add error notification here
    }
  };

  return (
    <div className='min-h-screen space-y-4'>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type='file'
        multiple
        accept='image/*'
        onChange={handleFileInputChange}
        className='hidden'
      />

      {/* 2-column layout: left wide, right narrow */}
      <div className='mx-auto grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4 items-stretch'>
        {/* Left Section */}
        <div className='bg-white rounded-2xl shadow p-4 md:p-5 flex flex-col gap-4 h-full'>
          {/* Header */}
          <div className='flex justify-between items-center'>
            <h2 className='text-lg font-semibold text-primaryTextColor'>Name</h2>
            <ChevronDown
              size={18}
              className='text-white bg-black w-4 h-4 rounded-full cursor-pointer'
            />
          </div>

          {/* Product Name + Description */}
          <div className='border-2 border-commonBorderColor rounded-lg p-4 md:p-5 flex flex-col gap-4 h-full'>
            <div>
              <label className='block text-sm font-medium text-primaryTextColor mb-1'>
                Product Name
              </label>
              <input
                type='text'
                value={productForm?.name}
                onChange={(e) =>
                  setProductForm((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                className='w-full border-2 border-gray-200 rounded-lg p-2 text-primaryTextColor'
                placeholder='Enter product name'
              />
            </div>
            <div className='flex-1 flex flex-col'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Product Description
              </label>
              <ProductDescription productForm={productForm} setProductForm={setProductForm} />
              {/* <textarea
								value={productForm.description}
								onChange={e =>
									setProductForm({
										...productForm,
										description: e.target.value,
									})
								}
								className='w-full border-2 border-gray-200 rounded-lg p-2 resize-none flex-1 text-black min-h-[120px]'
								placeholder='Enter product description'
							/> */}
            </div>
          </div>

          {/* Collapsible Sections */}
          <div className='flex flex-col gap-3 mt-4 flex-1'>
            {/* Product Details */}
            <div>
              <div
                onClick={() => toggleSection('productDetails')}
                className='flex justify-between items-center py-2 cursor-pointer'
              >
                <span className='text-black text-lg font-medium'>
                  Product Details
                </span>
                <ChevronRight
                  size={16}
                  className={`text-white bg-black w-4 h-4 rounded-full duration-200 ${openSections['productDetails'] && 'rotate-90'}`}
                />
              </div>
              {openSections['productDetails'] && (
                <div className='mt-2 border-2 border-commonBorderColor p-4 md:p-5 rounded-lg'>
                  <ProductDetailsSection productForm={productForm} setProductForm={setProductForm} />
                </div>
              )}
            </div>

            {/* Size */}
            <div>
              <div
                onClick={() => toggleSection('size')}
                className='flex justify-between items-center py-2 cursor-pointer'
              >
                <span className='text-black text-lg font-medium'>Size</span>
                <ChevronRight
                  size={16}
                  className={`text-white bg-black w-4 h-4 rounded-full duration-200 ${openSections['size'] && 'rotate-90'}`}
                />
              </div>
              {openSections['size'] && (
                <div className='mt-2 border-2 border-commonBorderColor p-4 md:p-5 rounded-lg'>
                  <SizeSection productForm={productForm} setProductForm={setProductForm} />
                </div>
              )}
            </div>

            {/* Offers */}
            <div>
              <div
                onClick={() => toggleSection('offers')}
                className='flex justify-between items-center py-2 cursor-pointer'
              >
                <span className='text-black text-lg font-medium'>Offers</span>
                <ChevronRight
                  size={16}
                  className={`text-white bg-black w-4 h-4 rounded-full duration-200 ${openSections['offers'] && 'rotate-90'}`}
                />
              </div>
              {openSections['offers'] && (
                <div className='mt-2 border-2 border-commonBorderColor rounded-lg p-4 md:p-5'>
                  <OffersSection productForm={productForm} setProductForm={setProductForm} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className='flex flex-col h-full'>
          <div className='bg-white rounded-2xl shadow p-4 md:p-5 flex flex-col gap-4 flex-1 h-full'>
            {/* Header */}
            <div className='flex justify-between items-center'>
              <h2 className='text-lg font-medium text-black'>Images</h2>
              <ChevronDown
                size={18}
                className='text-white bg-black w-4 h-4 rounded-full cursor-pointer'
              />
            </div>

            {/* Image Upload Section */}
            <div
              className='w-full flex-grow min-h-[300px] border-2 border-commonBorderColor rounded-lg relative overflow-hidden transition-colors'
            // onDragOver={handleDragOver}
            // onDrop={handleDrop}
            // onClick={() => fileInputRef.current?.click()}
            >
              {productForm.images?.length > 0 ? (
                <div className='relative w-full h-full'>
                  <img
                    src={productForm.images[selectedImageIndex]}
                    alt={`Product ${selectedImageIndex + 1}`}
                    className='w-full h-full object-cover'
                  />
                  {/* Upload overlay on hover */}
                  <div className='absolute inset-0 transition-all duration-200 flex items-center justify-center'>
                    <div className='text-white text-center'>
                      {/* <Upload size={32} className='mx-auto mb-2' />
											<p className='text-sm'>
												Click or drag to add more images
											</p> */}
                    </div>
                  </div>
                </div>
              ) : (
                <div className='w-full h-full flex flex-col items-center justify-center text-gray-500 hover:text-gray-700 transition-colors'>
                  {/* <Upload size={48} className='mb-4' /> */}
                  {/* <p className='text-lg font-medium mb-2'>
										Upload Product Images
									</p>
									<p className='text-sm text-center px-4'>
										Click here or drag and drop images to upload
									</p>
									<p className='text-xs text-gray-400 mt-2'>
										Supports: JPG, PNG, WebP
									</p> */}
                </div>
              )}

              {/* Upload Progress Overlay */}
              {isUploading && (
                <div className='absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center'>
                  <div className='text-white text-center'>
                    <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
                    <p>Uploading images...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className='flex gap-2 overflow-x-auto py-2'>
              {productForm?.images?.map((image, index) => (
                <div key={index} className='relative flex-shrink-0'>
                  <div
                    className={`w-16 h-16 border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${selectedImageIndex === index
                      ? 'border-editColor ring-2 ring-blue-200'
                      : 'border-gray-200 hover:border-gray-400'
                      }`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className='w-full h-full object-cover'
                    />
                  </div>
                  {/* Delete button */}
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      removeImage(index);
}}
                    className='absolute -top-2 -right-1 w-5 h-5 bg-red-800 text-white rounded-full flex items-center justify-center hover:bg-red-500 transition-colors cursor-pointer'
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}

              {/* Add more images button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className='w-16 h-16 border-2 border-gray-200 rounded-lg flex items-center justify-center hover:border-gray-400 hover:bg-gray-50 transition-colors flex-shrink-0'
                disabled={isUploading}
              >
                {isUploading ? (
                  <div className='animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400'></div>
                ) : (
                  <Plus
                    size={20}
                    className='text-white w-6 h-6 bg-black rounded-full'
                  />
                )}
              </button>
            </div>

            {/* Collapsible Sections */}
            <div className='flex flex-col gap-3 mt-4'>
              {/* All Category */}
              <div>
                <div
                  onClick={() => toggleSection('allCategory')}
                  className='flex justify-between items-center py-2 cursor-pointer'
                >
                  <span className='text-primaryTextColor text-lg font-medium'>
                    All Category
                  </span>
                  <ChevronRight
                    size={16}
                    className={`text-white bg-primtext-primaryTextColor w-4 h-4 rounded-full duration-200 ${openSections['allCategory'] && 'rotate-90'}`}
                  />
                </div>
                {openSections['allCategory'] && (
                  <div className='mt-2 border-2 border-gray-200 rounded-lg p-4 md:p-5'>
                    <AllCategorySection productForm={productForm} setProductForm={setProductForm} />
                  </div>
                )}
              </div>

              {/* Product SKU */}
              <div>
                <div
                  onClick={() => toggleSection('productSku')}
                  className='flex justify-between items-center py-2 cursor-pointer'
                >
                  <span className='text-primaryTextColor text-lg font-medium'>
                    Product SKU
                  </span>
                  <ChevronRight
                    size={16}
                    className={`text-white bg-black w-4 h-4 rounded-full duration-200 ${openSections['productSku'] && 'rotate-90'}`}
                  />
                </div>
                {openSections['productSku'] && (
                  <div className='mt-2 border-2 border-gray-200 rounded-lg p-4 md:p-5'>
                    <ProductSkuSection productForm={productForm} setProductForm={setProductForm} />
                  </div>
                )}
              </div>

              {/* Measurements */}
              <div>
                <div
                  onClick={() => toggleSection('measurements')}
                  className='flex justify-between items-center py-2 cursor-pointer'
                >
                  <span className='text-primaryTextColor text-lg font-medium'>
                    Measurements
                  </span>
                  <ChevronRight
                    size={16}
                    className={`text-white bg-black w-4 h-4 rounded-full duration-200 ${openSections['measurements'] && 'rotate-90'}`}
                  />
                </div>
                {openSections['measurements'] && (
                  <div className='mt-2 border-2 border-gray-200 rounded-lg p-4 md:p-5'>
                    <Measurment productForm={productForm} setProductForm={setProductForm} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Buttons aligned at bottom */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 w-full'>
            <button
              type='submit'
              onClick={handleCreateProduct}
              disabled={isCreating || !productForm?.name?.trim()}
              // disabled={isCreating || isUpdating || !productForm.name.trim()}
              className='bg-black btn cursor-pointer text-white px-6 py-2 rounded-full font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-colors'
            >
              {isCreating ? (
                <>
                  <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
                  Saving...
                </>
              ) : (
                'Save'
              )}
              {/* {isCreating || isUpdating ? (
								<>
									<div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
									Saving...
								</>
							) : (
								'Save'
							)} */}
            </button>

            <button
              type='button'
              onClick={() => {
                if (productForm.images.length > 0) {
                  window.open(productForm.images[selectedImageIndex], '_blank');
                }
              }}
              disabled={productForm?.images?.length === 0}
              className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 cursor-pointer btn text-white px-6 py-2 rounded-full font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
            >
              Preview
            </button>

            <button
              type='button'
              onClick={() => handleSubmit('publish')}
              disabled={
                isCreating ||
                !productForm?.name?.trim() ||
                !productForm?.categoryId?.trim()
              }
              // disabled={
              // 	isCreating ||
              // 	isUpdating ||
              // 	!productForm.name.trim() ||
              // 	!productForm.categoryId.trim()
              // }
              className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 btn cursor-pointer text-white px-6 py-2 rounded-full font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
            >
              {isCreating ? (
                <>
                  <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
                  Publishing...
                </>
              ) : (
                'Publish'
              )}
              {/* {isCreating || isUpdating ? (
								<>
									<div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
									Publishing...
								</>
							) : (
								'Publish'
							)} */}
            </button>

            <button
              type='button'
              onClick={() => {
                if (window.confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
                  // Reset form or navigate back
                  setProductForm({
                    name: '',
                    description: '',
                    costPrice: 0,
                    regularPrice: 0,
                    sellPrice: 0,
                    images: [],
                    categoryId: '',
                    isFeatured: false,
                    allowStock: true,
                    status: 'draft',
                    weight: '',
                    length: '',
                    width: '',
                    height: '',
                    tags: [],
                    allTags: '',
                    productCode: "",
                    productStock: 0,
                    gender: "",
                    size: "",
                    color: "",
                    coupons: "",
                    discount: 0,
                    startDate: "",
                    endDate: "",
                  });
                  setSelectedImageIndex(0);
                  route.push('/product-management');
                }
              }}
              className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 btn cursor-pointer text-white px-6 py-2 rounded-full font-medium flex items-center justify-center transition-colors'
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      {/* Success/Error Messages */}
      {Object.keys(uploadProgress).length > 0 && (
        <div className='fixed bottom-4 right-4 max-w-sm'>
          {Object.entries(uploadProgress).map(([id, progress]) => (
            <div
              key={id}
              className={`mb-2 p-3 rounded-lg ${progress === 100
                ? 'bg-doneColor text-white'
                : progress === -1
                  ? 'bg-cancelColor text-white'
                  : 'bg-editColor text-white'
                }`}
            >
              {progress === 100
                ? 'Image uploaded successfully!'
                : progress === -1
                  ? 'Upload failed. Please try again.'
                  : `Uploading... ${Math.round(progress)}%`}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminProductPage;
