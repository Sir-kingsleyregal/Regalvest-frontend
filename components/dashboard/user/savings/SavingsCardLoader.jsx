import React from 'react';

const SavingsCardLoader = () => {
    return (
        <div className="flex-1 relative p-8 2xl:p-10 h-[250px] rounded-lg animate-pulse bg-white border border-gray-200">
            <div className="pb-5">
                {/* Skeleton for title */}
                <div className="h-6 w-1/2 bg-gray-300 rounded mb-2"></div>
                
                {/* Skeleton for description */}
                <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
            </div>

            {/* Skeleton for amount */}
            <div className="absolute bottom-7 w-1/3 h-8 bg-gray-300 rounded"></div>
        </div>
    );
};

export default SavingsCardLoader;
