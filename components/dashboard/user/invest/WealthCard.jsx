import Link from 'next/link';
import React from 'react';

const WealthCard = ({ item }) => {
    const { bg, name, link } = item;

    return (
        <Link href={link}>

            <div className="relative h-32 sm:h-60 p-5 rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${bg})` }}>

                {/* Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-dark"></div>

                {/* Content */}
                <h2 className="text-white absolute bottom-3 sm:bottom-6 text-base font-bold">{name}</h2>

            </div>

        </Link>
    );
};

export default WealthCard;
