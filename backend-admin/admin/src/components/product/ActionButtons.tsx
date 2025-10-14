import { ProductForm } from '@/lib/types/productTypes';
import React from 'react';

interface ActionButtonsProps {
  productForm: ProductForm;
  selectedImageIndex: number;
  isCreating: boolean;
  onSave: (e: any) => void;
  onPublish: () => void;
  onCancel: () => void;
  onPreview: () => void;
  paramsFound: boolean;
  id : any;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  productForm,
  paramsFound,
  selectedImageIndex,
  isCreating,
  onSave,
  onPublish,
  onCancel,
  onPreview,
  id
}) => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 w-full'>
      <button
        type='submit'
        onClick={onSave}
        disabled={isCreating || !productForm?.name?.trim()}
        className='bg-commonBtnBg hover:bg-commonBtnBgHover btn cursor-pointer text-white px-6 py-2 rounded-full font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
      >
        {isCreating ? (
          <>
            <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
            Saving...
          </>
        ) : (
          id ? 'Update' : 'Save'
        )}
      </button>

      <button
        type='button'
        onClick={onPreview}
        disabled={productForm?.images?.length === 0}
        className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 cursor-pointer btn text-white px-6 py-2 rounded-full font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
      >
        Preview
      </button>

      <button
        type='button'
        onClick={onPublish}
        disabled={
          isCreating ||
          !productForm?.name?.trim() ||
          !productForm?.categoryId?.trim()
        }
        className='bg-commonBtnBg hover:bg-commonBtnBgHover btn cursor-pointer text-white px-6 py-2 rounded-full font-medium flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
      >
        {isCreating ? (
          <>
            <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
            Publishing...
          </>
        ) : (
          'Publish'
        )}
      </button>

      <button
        type='button'
        onClick={onCancel}
        className='bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 btn cursor-pointer text-white px-6 py-2 rounded-full font-medium flex items-center justify-center transition-colors'
      >
        Cancel
      </button>
    </div>
  );
};

export default ActionButtons;