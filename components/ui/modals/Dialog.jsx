import React, { useEffect } from 'react';

function Dialog({ open, onClose, size, children, backdropClick = true, scroll = true }) {
    
    useEffect(() => {
        if (scroll) {
            document.body.style.overflow = open ? 'hidden' : 'auto';
        }

        return () => {
            if (!open && scroll) {
                document.body.style.overflow = 'auto';
            }
        };
    }, [open, scroll]);

    if (!open) return null;

    let maxWidthClass = 'max-w-xl'; 
    if (size === 'small') {
        maxWidthClass = 'max-w-md';
    } else if (size === 'medium') {
        maxWidthClass = 'max-w-lg';
    }

    const handleBackdropClick = () => {
        if (backdropClick) {
            onClose();
        }
    };

    return (
        <div className={`fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity ${open ? 'block' : 'hidden'}`} onClick={handleBackdropClick}>
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div className="flex h-screen items-center justify-center p-4 text-center sm:items-center sm:p-0">
                    <div className={`relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 w-full ${maxWidthClass}`}>
                        <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dialog;
