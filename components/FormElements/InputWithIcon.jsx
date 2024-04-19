import React, { useState } from 'react';
import { useField } from 'formik';
import Image from 'next/image'; // Import the Image component

function InputWithIcon({ label, icon, className, onIconClick, isImage, ...props }) {
    const [field, meta] = useField(props);

    return (
        <div className="form-group mb-4">
            <label className="form-label text-xs sm:text-sm mb-1">{label}</label>
            <div className="relative">
                <input
                    type="text"
                    className={`form-control pr-11 shadow-none ${meta.touched && meta.error && 'is-invalid'} ${className || ''}`}
                    {...field}
                    {...props}
                />
                { isImage && isImage ? ( // Check if isImage prop is true
                    <div className="absolute top-2.5 right-0 z-50 pr-4">
                        <Image src={icon} width={70} height={23} className='w-6 h-6' />
                    </div>
                ) : (
                    icon && onIconClick && ( // Render the icon if it exists and onIconClick is defined
                        <div
                            onClick={onIconClick}
                            className="absolute cursor-pointer top-3 right-0 flex items-center z-50 pr-4"
                        >
                            {icon}
                        </div>
                    )
                )}
            </div>
            {meta.touched && meta.error ? (
                <div className="text-red-600 text-xs font-light mt-2">{meta.error}</div>
            ) : null}
        </div>
    );
}

export default InputWithIcon;
