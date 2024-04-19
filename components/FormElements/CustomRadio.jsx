import React from 'react';
import { useField } from 'formik';

function CustomCheckbox({ label, className, ...props }) {
    const [field, , helpers] = useField(props);

    const handleChange = () => {
        helpers.setValue(!field.value);
    };

    return (
        <div className={`relative ${className || ''}`}>
            <input
                type="checkbox"
                id={props.id || 'hs-basic-usage'}
                className={`opacity-0 absolute z-[-1] ${field.checked ? 'checked' : ''}`}
                {...field}
                {...props}
                onChange={handleChange}
            />
            <label
                htmlFor={props.id || 'hs-basic-usage'}
                className={`cursor-pointer select-none relative w-[3.25rem] h-7 p-px bg-gray-100 border-transparent text-transparent rounded-full transition-colors ease-in-out duration-200 focus:ring-blue ${field.checked ? 'checked' : ''}`}
            >
                {label}
            </label>
        </div>
    );
}

export default CustomCheckbox;
