import { getFormattedCoin } from '@/utils/formatCoin';
import React from 'react';

const CurrencyConversionStatus = ({ cLoading, error, convertedData }) => {
    return (
        <div className="mb-3 flex items-center gap-1 justify-end">
            {cLoading ? (
                <p className="text-xs">Getting currency conversion data...</p>
            ) : error ? (
                <p className="text-xs text-red-500">{error}</p>
            ) : (
                convertedData && (
                    <div className="flex items-center">
                        <span className="justify-end w-auto gap-x-1.5 py-1 px-2 rounded-full text-[12px] font-medium bg-[#F2F4F7] text-[#344054]">
                            {getFormattedCoin(
                                convertedData?.to_currency,
                                convertedData?.to_amount || 0
                            )}
                        </span>
                        <p className="text-xs uppercase pl-1">{convertedData?.to_currency}</p>
                    </div>
                )
            )}
        </div>
    );
};

export default CurrencyConversionStatus;
