import React from 'react';

const Container = ({ children, width = "max-w-7xl" }) => {
    return (
        <div className={`mx-auto ${width} px-4 sm:px-6 lg:px-8`}>
            {children}
        </div>
    );
};

export default Container;
