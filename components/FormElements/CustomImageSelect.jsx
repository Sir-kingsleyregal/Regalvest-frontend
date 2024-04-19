import React, { useState } from 'react';
import { useField } from 'formik';

function CustomImageSelect({ label, className, options, ...props }) {
  const [field, meta] = useField(props);
  const [selectedOption, setSelectedOption] = useState(options[0]);

  const handleSelectChange = (event) => {
    const selectedValue = event.target.value;
    const selectedOption = options.find((option) => option.value === selectedValue);
    setSelectedOption(selectedOption);
    field.onChange(event); // Make sure to propagate the change event to Formik
  };

  return (
    <div className="form-group mb-4">
      <label className="form-label text-xs sm:text-sm mb-1">{label}</label>
      <div className="relative">
        <img
          src={selectedOption.image}
          className="w-6 h-6 rounded-full top-[9px] left-3 object-cover absolute z-50"
          alt=""
        />
        <select
          {...field}
          {...props}
          onChange={handleSelectChange}
          value={selectedOption.value}
          className={`relative form-control ps-12 ${meta.touched && meta.error && 'is-invalid'} ${className || ''}`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {meta.touched && meta.error ? (
          <div className="text-red-600 text-xs font-light mt-2">{meta.error}</div>
        ) : null}
      </div>
    </div>
  );
}

export default CustomImageSelect;
