import React from 'react';
import PropTypes from 'prop-types';

const WalletIcon2 = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 24 24"
        fill="none"
    >
        <path d="M22 6H6C3.79086 6 2 7.79086 2 10V18C2 20.2091 3.79086 22 6 22H18C20.2091 22 22 20.2091 22 18V6Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M22 6C22 3.79086 20.2091 2 18 2H12C9.79086 2 8 3.79086 8 6V6H22V6Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M2 12L2 16L6 16C7.10457 16 8 15.1046 8 14V14C8 12.8954 7.10457 12 6 12L2 12Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
);

WalletIcon2.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

WalletIcon2.defaultProps = {
    color: "#A3AED0",
    width: "24",
    height: "24",
};

export default WalletIcon2;

