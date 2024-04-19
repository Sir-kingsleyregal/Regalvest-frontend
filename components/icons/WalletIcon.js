import React from 'react';
import PropTypes from 'prop-types';

const WalletIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 22 22"
        fill="none"
    >
        <path d="M2.625 5.25C2.625 3.317 4.192 1.75 6.125 1.75H14.875C16.808 1.75 18.375 3.317 18.375 5.25V15.75C18.375 17.683 16.808 19.25 14.875 19.25H6.125C4.192 19.25 2.625 17.683 2.625 15.75V5.25Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14.875 6.125L6.125 6.125" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.875 10.5L6.125 10.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5 14.875L6.125 14.875" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

WalletIcon.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

WalletIcon.defaultProps = {
    color: "#A3AED0",
    width: "22",
    height: "22",
};

export default WalletIcon;
