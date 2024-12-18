import React from 'react';
import PropTypes from 'prop-types';

const PayIcon2 = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 21 19"
        fill="none"
    >
        <path d="M10 15H4C3.20435 15 2.44129 14.6839 1.87868 14.1213C1.31607 13.5587 1 12.7956 1 12V4C1 3.20435 1.31607 2.44129 1.87868 1.87868C2.44129 1.31607 3.20435 1 4 1H16C16.7956 1 17.5587 1.31607 18.1213 1.87868C18.6839 2.44129 19 3.20435 19 4V8.5M1 6H19M14 15H20M20 15L17 12M20 15L17 18M5.005 11H5.01M9 11H11" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

PayIcon2.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

PayIcon2.defaultProps = {
    color: "#A3AED0",
    width: "21",
    height: "19",
};

export default PayIcon2;

