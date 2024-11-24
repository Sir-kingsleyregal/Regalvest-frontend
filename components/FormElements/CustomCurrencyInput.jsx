import React from 'react';
import { useField } from 'formik';
import CurrencyInput from 'react-currency-input-field';

function CustomCurrencyInput({ label, className, formGroupClass, currencyType = '', ...props }) {
    const [field, meta, helpers] = useField(props);

    const isCrypto = /^[A-Za-z]{3,5}$/.test(currencyType);

    const handleValueChange = (value) => {
        helpers.setValue(value || '');
    };

    return (
        <div className={`form-group ${formGroupClass || 'mb-4'}`}>
            <label className="form-label text-xs mb-1">{label}</label>
            <div className="relative">

                <span className='text-gray-500 text-xs absolute top-[14px] left-4 uppercase'> {currencyType} </span>

                <CurrencyInput
                    className={`form-control shadow-none pl-14 ${meta.touched && meta.error ? 'is-invalid' : ''} ${className || ''}`}
                    value={field.value}
                    onValueChange={handleValueChange}
                    prefix={isCrypto ? '' : `${currencyType.toUpperCase()} `}
                    allowDecimals
                    decimalSeparator="."
                    groupSeparator=","
                    {...props}
                />

            </div>
            {meta.touched && meta.error ? (
                <div className="text-red-600 text-xs font-light mt-2">{meta.error}</div>
            ) : null}
        </div>
    );
}

export default CustomCurrencyInput;
