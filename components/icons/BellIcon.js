import React from 'react';
import PropTypes from 'prop-types';

const BellIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 22 22"
        fill="none"
    >
        <path d="M15.6263 18.2083H20.8346L19.3712 16.7449C18.9743 16.348 18.7513 15.8097 18.7513 15.2484V11.9583C18.7513 9.23705 17.0121 6.92197 14.5846 6.06397V5.70833C14.5846 4.55774 13.6519 3.625 12.5013 3.625C11.3507 3.625 10.418 4.55774 10.418 5.70833V6.06397C7.99048 6.92197 6.2513 9.23705 6.2513 11.9583V15.2484C6.2513 15.8097 6.02833 16.348 5.63144 16.7449L4.16797 18.2083H9.3763M15.6263 18.2083V19.25C15.6263 20.9759 14.2272 22.375 12.5013 22.375C10.7754 22.375 9.3763 20.9759 9.3763 19.25V18.2083M15.6263 18.2083H9.3763" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);



    BellIcon.propTypes = {
    color: PropTypes.string,
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
            height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

BellIcon.defaultProps = {
    color: "#A3AED0",
    width: "22",
    height: "22",
};

export default BellIcon;
