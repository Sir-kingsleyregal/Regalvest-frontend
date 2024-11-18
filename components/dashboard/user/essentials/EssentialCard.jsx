import React from 'react';
import PropTypes from 'prop-types';
import Image from 'next/image';
import Link from 'next/link';

const EssentialCard = ({ img, title, desc, bg, link }) => {
    return (
        <Link href={`/dashboard/${link}`} className={`flex items-center border gap-x-3 p-4 2xl:p-8 rounded-lg tracking-tighter ${bg}`}>

                <Image src={img} height={81} width={80} className='object-cover w-16 sm:w-20' />

            <div className='flex-1'>
                <h2 className='text-base 2xl:text-lg font-semibold text-black mb-1.5'>{title}</h2>
                <p className="text-xs 2xl:text-sm leading-5">{desc}</p>
                
            </div>
            
        </Link>
    );
};

EssentialCard.propTypes = {
    img: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    desc: PropTypes.string.isRequired,
    bg: PropTypes.string, // Background color is optional
};

EssentialCard.defaultProps = {
    bg: 'bg-[#E6F9FF]', // Default background color
};

export default EssentialCard;
