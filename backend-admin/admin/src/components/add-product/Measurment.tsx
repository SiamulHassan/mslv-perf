
import { RxCross2 } from 'react-icons/rx';
type Props = {
  productForm: {
    weight: string;
    length: string;
    width: string;
    height: string;
    tags: string[];
    allTags: string;
  };
  setProductForm: React.Dispatch<React.SetStateAction<any>>;
}

const Measurment = ({ productForm, setProductForm }: Props) => {

  // ====== add tags ===========
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && productForm.allTags.trim() !== "") {
      e.preventDefault();
      setProductForm((prev: any) => ({
        ...prev,
        tags: [...prev.tags, prev.allTags.trim()],
        allTags: "",
      }));
    }
  };

  // ======== remove tags =========
  const removeTag = (tag: string) => {
    setProductForm((prev: any) => ({
      ...prev,
      tags: prev.tags.filter((t: string) => t !== tag),
    }));
  };

  return (
    <div className='space-y-4'>
      <div>
        <label className='block text-sm font-medium text-primaryTextColor mb-1'>
          Weight (kg)
        </label>
        <input
          type='text'
          value={productForm.weight}
          onChange={(e) => setProductForm((prev: any) => ({ ...prev, weight: e.target.value }))}
          className='w-full border-2 border-commonBorderColor rounded-lg p-2 text-primaryTextColor'
        />
      </div>
      <div className='grid grid-cols-3 gap-4'>
        <div>
          <label className='block text-sm font-medium text-primaryTextColor mb-1'>
            Length
          </label>
          <input
            type='text'
            value={productForm.length}
            onChange={(e) => setProductForm((prev: any) => ({ ...prev, length: e.target.value }))}
            className='w-full border-2 border-commonBorderColor rounded-lg p-2  text-primaryTextColor'
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-primaryTextColor mb-1'>
            Width
          </label>
          <input
            type='text'
            value={productForm.width}
            onChange={(e) => setProductForm((prev: any) => ({ ...prev, width: e.target.value }))}
            className='w-full border-2 border-commonBorderColor rounded-lg p-2  text-primaryTextColor'
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-primaryTextColor mb-1'>
            Height
          </label>
          <input
            type='text'
            value={productForm.height}
            onChange={(e) => setProductForm((prev: any) => ({ ...prev, height: e.target.value }))}
            className='w-full border-2 border-commonBorderColor rounded-lg p-2  text-primaryTextColor'
          />
        </div>
      </div>

      {/* tags */}
      <div>
        <label className='block text-sm font-medium text-primaryTextColor mb-1'>
          Tags
        </label>
        <div className="w-full border-2 border-commonBorderColor rounded-sm py-2 px-4 flex flex-wrap gap-2 focus-within:border-primtext-primaryTextColor">
          {productForm?.tags?.map((tag, idx) => (
            <span
              key={idx}
              className="flex items-center bg-sky-100 text-editColor px-2 py-1 rounded-sm text-sm gap-1"
            >
              {tag}
              <button
                type="button"
                className="ml-1 text-red-900 hover:text-red-500 cursor-pointer"
                onClick={() => removeTag(tag)}
              >
                <RxCross2 />
              </button>
            </span>
          ))}
          <input
            type="text"
            value={productForm.allTags}
            onChange={(e) =>
              setProductForm((prev: any) => ({
                ...prev,
                allTags: e.target.value,
              }))
            }
            onKeyDown={handleKeyDown}
            className="outline-none p-1 text-sm text-primaryTextColor"
            placeholder="Type and press Enter"
          />
        </div>
      </div>
    </div>
  )
}

export default Measurment