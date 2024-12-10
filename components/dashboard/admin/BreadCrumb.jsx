import React from 'react';
import Link from 'next/link';

const BreadCrumb = ({ segments, title }) => {
    return (
        <div className="">

            <h1 className='text-base sm:text-lg md:text-xl font-bold text-blue'> {title} </h1>

            <div className="flex items-center flex-wrap">
                {segments.map((segment, index) => (
                    <React.Fragment key={index}>
                        {index > 0 && (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-2.5 h-2.5 mx-1 text-gray-800"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        )}
                        {segment.link ? (
                            <Link href={segment.link} className="text-primary text-xs font-medium">
                                {segment.title}
                            </Link>
                        ) : (
                            <p className="text-secondary text-xs">{segment.title}</p>
                        )}
                    </React.Fragment>
                ))}
            </div>

        </div>
    );
};

export default BreadCrumb;
