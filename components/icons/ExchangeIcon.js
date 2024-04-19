import React from 'react';
import PropTypes from 'prop-types';

const ExchangeIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 22 22"
        fill="none"
    >
        <path d="M20 6.44434L12 9.99989L4 6.44434" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.6246 4.94425L13.6246 2.72202C12.5903 2.26235 11.4097 2.26235 10.3754 2.72202L5.37545 4.94425C3.93093 5.58625 3 7.01874 3 8.59949V15.4005C3 16.9813 3.93094 18.4137 5.37545 19.0558L10.3754 21.278C11.4097 21.7376 12.5903 21.7376 13.6246 21.278L18.6246 19.0558C20.0691 18.4137 21 16.9813 21 15.4005V8.59949C21 7.01874 20.0691 5.58625 18.6246 4.94425Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 10V21" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);


    ExchangeIcon.propTypes = {
    color: PropTypes.string,
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
            height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

ExchangeIcon.defaultProps = {
    color: "#A3AED0",
    width: "22",
    height: "22",
};

export default ExchangeIcon;
