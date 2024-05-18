import React from 'react';

const Container = ({ children }) => {
    return (
        <div className="max-w-7xl m-auto px-4 sm:px-8 md:px-12">
            {children}
        </div>
    );
};

export default Container;
