import React from 'react';

const Pagination = ({ currentPage, totalItems, perPage, onPageChange }) => {

    const totalPages = Math.ceil(totalItems / perPage);

    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    return (
        <div className="pt-5 border-t px-5 flex gap-y-3 items-center justify-between flex-wrap text-xs">

            <p className="text-dark text-xs font-medium">
                Page {currentPage} of {totalPages}
            </p>

            <div className="flex items-center gap-x-3">

                <button
                    className="btn btn-outline rounded-md py-1 px-2 text-xs font-medium tracking-tighter"
                    onClick={handlePrevious}
                    disabled={currentPage === 1}>
                    Previous
                </button>

                <button
                    className="btn btn-outline rounded-md py-1 px-2 text-xs font-medium tracking-tighter"
                    onClick={handleNext}
                    disabled={currentPage >= totalPages || totalPages === 0}>
                    Next
                </button>

            </div>
        </div>
    );
};

export default Pagination;
