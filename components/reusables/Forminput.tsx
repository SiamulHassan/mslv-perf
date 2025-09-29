import React, { useMemo } from 'react'

type Option = {
  value: string;
  label: string;
}

type Props = {
  type?: string;
  name: string;
  value?: string;
  placeholder: string;
  onChange: any
  className?: string;
  labelText?: string;
  required?: boolean;
  variant?: 'input' | 'select';
  options?: Option[];
  disabled?: boolean;
}

const Forminput = ({ 
  type = 'text', 
  name, 
  value, 
  placeholder, 
  onChange, 
  className, 
  labelText, 
  required,
  variant = 'input',
  options = [],
  disabled = false
}: Props) => {
  const baseClassName = `w-full px-4 py-2 border font-primary font-normal text-lg text-[#000] outline-none border-gray-300 rounded-xl placeholder-gray-300 ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''} ${className}`;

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
      {
        variant === 'select' ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            disabled={disabled}
            className={baseClassName}
          >
            <option value="" hidden>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            required={required}
            disabled={disabled}
            className={baseClassName}
          />
        )
      }
    </div>
  )
}

export default Forminput