import React from 'react'
import parse from 'html-react-parser'

type Props = {
  productForm?: any
}

const Preview = ({ productForm }: Props) => {
  console.log('productForm', productForm)
  console.log('productForm sizes', productForm?.sizeChart)

  return (
    <div className='flex flex-col lg:flex-row gap-10 pb-4 w-full'>
      <div className='w-full px-30 py-10 mx-30 flex bg-box justify-between h-[800px] overflow-y-scroll'>
        <div className='flex flex-col gap-2 justify-center p-2 w-[600px]'>
          <img src={productForm?.images[0]} alt="" />
          <div className='flex justify-center'>
            {productForm?.images?.map((image: any) => (
              <img
                key={image}
                loading='lazy'
                src={image}
                alt={image.alt}
                className='w-20 h-16 lg:w-24 lg:h-20 object-cover rounded'
              />
            ))}
          </div>
        </div>


        <section className='font-primary w-[700px]'>
          <h1 className='text-2xl'>{productForm?.name}</h1>
          {/* <img src="/preview.png" alt="image" /> */}

          {/* Price and Rating Section */}
          <p className='mt-6'>৳{productForm?.regularPrice}</p>

          {/* Size Selection */}
          <div className='mt-6'>
            <div className='flex gap-2 items-center'>
              <h6 className='text-2xl text-insetBgColor relative'>
                <span className='text-cancelColor absolute top-[-10px]'>*</span> Size:
              </h6>
              <div>
                {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <button
                    key={size}
                    className={`border rounded px-4 py-2 bg-white text-primaryTextColor mx-1`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Color Selection */}
          <div className='mt-6'>
            <div className=' flex gap-2 items-start'>
              <h6 className='text-2xl text-insetBgColor relative'> Color: </h6>
              <div>
                {['#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500'].map(color => (
                  <button
                    key={color}
                    style={{ backgroundColor: color }}
                    className={`border p-2 rounded-sm mx-1 `}
                  >
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* size chart */}
          <div className='overflow-x-auto rounded-lg mt-6'>
            <table className='w-full border-collapse border-2 border-commonBorderColor text-sm text-center'>
              <thead>
                <tr className='bg-gray-100 text-base font-medium text-black text-left'>
                  <td className='p-2' colSpan={4} style={{ border: 'none' }}>
                    All are sizes in CM
                  </td>
                </tr>
                <tr>
                  <th className='border-2 border-commonBorderColor p-2 text-primaryTextColor'>Size</th>
                  <th className='border-2 border-commonBorderColor p-2 text-primaryTextColor'>Chest</th>
                  <th className='border-2 border-commonBorderColor p-2 text-primaryTextColor'>Length</th>
                  <th className='border-2 border-commonBorderColor p-2 text-primaryTextColor'>Sleeve</th>
                </tr>
              </thead>
              <tbody>
                {['S', 'M', 'L', 'XL', 'XXL'].map(size => {
                  const data = productForm?.sizeChart?.[size] || {};
                  return (
                    <tr key={size}>
                      <td className="border border-commonBorderColor p-2 text-primaryTextColor">{size}</td>
                      <td className="border border-commonBorderColor p-2 text-primaryTextColor">{data?.chest ?? '-'}</td>
                      <td className="border border-commonBorderColor p-2 text-primaryTextColor">{data?.length ?? '-'}</td>
                      <td className="border border-commonBorderColor p-2 text-primaryTextColor">{data?.sleeve ?? '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Description */}
          <div className='mt-6'>
            <h6 className='text-2xl text-insetBgColor relative'>Description:</h6>
            <div className='mt-2 text-primaryTextColor'>{parse(productForm?.description)}</div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Preview