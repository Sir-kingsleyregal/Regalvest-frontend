import React from 'react';
import PropTypes from 'prop-types';

const FilterIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 20 20"
        fill="none"
    >
        <path d="M5 10H15M2.5 5H17.5M7.5 15H12.5" stroke={color} strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

FilterIcon.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

FilterIcon.defaultProps = {
    color: "#A3AED0",
    width: "20",
    height: "20",
};

export default FilterIcon;
