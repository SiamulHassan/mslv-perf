import React from 'react'

type ReusableInputProps = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  as?: 'input' | 'select'; // choose between input or select
  options?: { label: string; value: string }[]; // for select
};

const ReuseableInput = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  as = 'input',
  options,
  name
}: ReusableInputProps) => {
  return (
    <div>
      <label className='block text-sm font-medium text-primaryTextColor mb-1'>
        {label}
      </label>

      {as === 'select' ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className='w-full px-4 py-2 rounded-lg border border-commonBorderColor text-primaryTextColor focus:outline-none focus:ring-2 focus:ring-primaryTextColor'
        >
          <option value="" disabled hidden className='bg-transparent text-[#00000022]'>
            Select {label} 
          </option>
          {options?.map(opt => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className='w-full px-4 py-2 rounded-lg border border-commonBorderColor text-primaryTextColor focus:outline-none focus:ring-2 focus:ring-black'
        />
      )}
    </div>
  )
}

export default ReuseableInput