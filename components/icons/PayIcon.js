import React from 'react';
import PropTypes from 'prop-types';

const PayIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 22 22"
        fill="none"
    >
        <path d="M6.84545 14.1415L5.02344 6.41699H20.0102C20.7829 6.41699 21.3491 7.06834 21.1616 7.74208L19.5615 13.4902C19.3182 14.3632 18.4921 15.005 17.495 15.0945L9.40457 15.8216C8.1986 15.9293 7.0959 15.2054 6.84545 14.1415V14.1415Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.02101 6.41687L4.24947 3.21875H2.20312" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.0553 18.959C16.5585 18.959 16.1553 19.3623 16.1602 19.859C16.1602 20.3557 16.5635 20.759 17.0602 20.759C17.5569 20.759 17.9602 20.3557 17.9602 19.859C17.9577 19.3623 17.5544 18.959 17.0553 18.959Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.64242 18.959C8.14503 18.959 7.74121 19.3617 7.74614 19.8578C7.74121 20.3563 8.1475 20.759 8.64488 20.759C9.14227 20.759 9.54609 20.3563 9.54609 19.8602C9.54609 19.3617 9.14227 18.959 8.64242 18.959Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

PayIcon.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

PayIcon.defaultProps = {
    color: "#A3AED0",
    width: "22",
    height: "22",
};

export default PayIcon;
