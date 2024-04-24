import React from 'react';
import { useField } from 'formik';
import Multiselect from 'multiselect-react-dropdown';

function MultipleSelect({ label, className, options, ...props }) {
    const [field, meta, helpers] = useField(props);

    const handleChange = (selectedList, selectedItem) => {
        const selectedKeys = selectedList.map(item => item.name).join(','); // Join values with a comma
        helpers.setValue(selectedKeys);
    };

    const handleBlur = () => {
        helpers.setTouched(true);
    };

    return (
        <div className="form-group mb-4">
            <label className="form-label text-xs sm:text-sm mb-1"> {label} </label>
            <Multiselect
                options={options}
                selectedValues={options.filter(option => field?.value?.includes(option.name))}
                onSelect={handleChange}
                onRemove={handleChange}
                onBlur={handleBlur}
                displayValue="name" 
                placeholder={label} // Optional placeholder text
                closeOnSelect={false}
            />
            {meta.touched && meta.error ? (
                <div className="text-red-600 text-xs font-light mt-2">{meta.error}</div>
            ) : null}
        </div>
    );
}

export default MultipleSelect;
