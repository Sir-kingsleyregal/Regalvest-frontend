import React from 'react';
import PropTypes from 'prop-types';

const ListIcon = ({ color, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 24 25"
        fill="none"
    >
        <g clip-path="url(#clip0_2769_7143)">
            <path fillRule="evenodd" clipRule="evenodd" d="M22.0004 15.0002C21.4494 14.6882 21.0004 13.6332 21.0004 13.0002C20.9999 11.1491 20.0645 9.51481 19.0004 8.00019C17.9363 6.48558 16.7416 5.62824 15.0004 5.00019C13.2591 4.37215 11.7863 3.51355 10.0004 4.00019C8.21444 4.48684 6.18232 5.57562 5.00038 7.00019C3.81844 8.42477 3.14902 10.1551 3.00038 12.0002C2.85174 13.8453 3.06173 16.4048 4.00038 18.0002C4.93903 19.5956 6.31538 20.2339 8.00038 21.0002C9.68538 21.7665 12.181 22.3414 14.0004 22.0002C15.9744 21.6322 17.9914 22.0002 20.0004 22.0002C20.8846 22.0003 21.3003 21.5402 22.0004 21.0002C22.7005 20.4602 23.776 19.8554 24.0004 19.0002C24.2248 18.1449 24.3452 16.8144 24.0004 16.0002C23.6556 15.186 22.7707 15.4342 22.0004 15.0002Z" fill={color} />
            <path d="M16 10L11 15L8 13" stroke="#FAFAF3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <clipPath id="clip0_2769_7143">
                <rect width="24" height="25" fill="white" />
            </clipPath>
        </defs>
    </svg>
);


ListIcon.propTypes = {
    color: PropTypes.string,
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

ListIcon.defaultProps = {
    color: "#A3AED0",
    width: "24",
    height: "35",
};

export default ListIcon;
