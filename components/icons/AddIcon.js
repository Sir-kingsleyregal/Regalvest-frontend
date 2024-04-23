import React from 'react';
import PropTypes from 'prop-types';

const AddIcon = ({ color, width, height }) => (
    <svg width={width} height={height} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.5 0.75V16.25M16.25 8.5L0.75 8.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);


AddIcon.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

AddIcon.defaultProps = {
    color: "#A3AED0",
    width: "17",
    height: "17",
};

export default AddIcon;
