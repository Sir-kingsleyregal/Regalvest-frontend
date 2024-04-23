import React from 'react';
import PropTypes from 'prop-types';

const EyeIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 22 22"
        fill="none"
    >
        <path d="M16.7268 4.80004C17.6449 5.76593 17.6449 7.23341 16.7268 8.1993C15.1785 9.82837 12.5193 12.0413 9.4987 12.0413C6.47808 12.0413 3.81888 9.82837 2.27055 8.1993C1.35253 7.23341 1.35253 5.76594 2.27055 4.80004C3.81888 3.17098 6.47808 0.958008 9.4987 0.958008C12.5193 0.958008 15.1785 3.17098 16.7268 4.80004Z" stroke={color} strokeWidth="1.5" />
        <path d="M11.8737 6.49967C11.8737 7.81135 10.8104 8.87467 9.4987 8.87467C8.18702 8.87467 7.1237 7.81135 7.1237 6.49967C7.1237 5.188 8.18702 4.12467 9.4987 4.12467C10.8104 4.12467 11.8737 5.188 11.8737 6.49967Z" stroke={color} strokeWidth="1.5" />
    </svg>
);


EyeIcon.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

EyeIcon.defaultProps = {
    color: "#A3AED0",
    width: "21",
    height: "17",
};

export default EyeIcon;
