import React from 'react';
import PropTypes from 'prop-types';

const InboxIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 22 22"
        fill="none"
    >
       <path d="M1.125 4.3335L9.34437 9.81308C10.0442 10.2796 10.9558 10.2796 11.6556 9.81308L19.875 4.3335M3.20833 15.7918H17.7917C18.9423 15.7918 19.875 14.8591 19.875 13.7085V3.29183C19.875 2.14124 18.9423 1.2085 17.7917 1.2085H3.20833C2.05774 1.2085 1.125 2.14124 1.125 3.29183V13.7085C1.125 14.8591 2.05774 15.7918 3.20833 15.7918Z" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

    InboxIcon.propTypes = {
    color: PropTypes.string,
        width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
            height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

InboxIcon.defaultProps = {
    color: "#A3AED0",
    width: "21",
    height: "17",
};

export default InboxIcon;
