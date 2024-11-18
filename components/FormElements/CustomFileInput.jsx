import { useField } from 'formik';
import React from 'react';

function CustomFileInput({ label, setFieldValue, className, ...props }) {
    const [field, meta] = useField(props); // useField is still used for validation handling

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFieldValue(props.name, file); // Set the file using the field's name
        }
    };

    return (
        <div className="form-group">
            <label className="form-label text-xs mb-1">{label}</label>

            <input
                className={`form-control shadow-none ${meta.touched && meta.error && 'is-invalid'} ${className || ''}`}
                type="file"
                onChange={handleFileChange} // Manually handle the file change
                {...props} // Spread remaining props (e.g., name)
            />
            {meta.touched && meta.error ? (
                <div className="text-red-600 text-xs font-light mt-2">{meta.error}</div>
            ) : null}
        </div>
    );
}

export default CustomFileInput;
