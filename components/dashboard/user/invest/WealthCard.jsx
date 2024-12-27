import Link from 'next/link';
import React from 'react';

const WealthCard = ({ item }) => {

    const { name, photo_url } = item;

    const redirectUrl = name.toLowerCase().includes('stock') || name.toLowerCase().includes('etfs') 
        ? 'invest/stock' 
        : `invest/${item.id}`;

    return (
        <Link href={redirectUrl}>

            <div className="relative h-36 sm:h-60 p-5 rounded-2xl overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${photo_url})` }}>

                {/* Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-dark"></div>

                {/* Content */}
                <h2 className="text-white absolute bottom-4 text-sm md:text-base font-bold uppercase">{name}</h2>

            </div>

        </Link>
    );
};

export default WealthCard;
