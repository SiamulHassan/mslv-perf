import React from 'react'

type Props = {
  type: string;
  name: string;
  value?: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  labelText?: string;
  required?: boolean;
}

const Forminput = ({ type, name, value, placeholder, onChange, className, labelText, required }: Props) => {
  return (
    <div className='relative w-full mt-5'>
      {
        labelText && (
          <label htmlFor={name} className='text-sm font-semibold text-[#000000ab] pl-2'>
            {labelText}
            {
              required && <span className='text-red-500'> *</span>  
            }
          </label>
        )
      }
      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        required
        className={`w-full px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-xl placeholder-gray-300 ${className}`} />
    </div >
  )
}

export default Forminput