import React, { useState } from 'react';
import { useField } from 'formik';

function TagInput({ label, className, formGroupClass, ...props }) {
    const [field, meta, helpers] = useField(props);
    const [tags, setTags] = useState(field.value || []);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const value = e.target.value.trim();
            if (value) {
                const newTags = [...tags, value];
                setTags(newTags);
                helpers.setValue(newTags);
                e.target.value = '';
            }
        }
    };

    const removeTag = (indexToRemove) => {
        const newTags = tags.filter((_, index) => index !== indexToRemove);
        setTags(newTags);
        helpers.setValue(newTags);
    };

    return (
        <div className={`form-group ${formGroupClass || 'mb-4'}`}>
            <label className="form-label text-xs sm:text-sm mb-1">{label}</label>

            <input
                className={`form-control shadow-none ${meta.touched && meta.error && 'is-invalid'} ${className || ''}`}
                onKeyDown={handleKeyDown}
                {...field}
                {...props}
            />

            <div>
                {tags.map((tag, index) => (
                    <span key={index} className="mr-1 mt-2 inline-block bg-gray-200 rounded-full px-3 py-1 text-xs font-medium text-gray-700 capitalize">
                        {tag}
                        <button type="button" className="ml-2" onClick={() => removeTag(index)}>x</button>
                    </span>
                ))}
            </div>

            {meta.touched && meta.error ? (
                <div className="text-red-600 text-xs font-light mt-2">{meta.error}</div>
            ) : null}
        </div>
    );
}

export default TagInput;
