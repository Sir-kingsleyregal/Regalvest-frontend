import Link from 'next/link';
import products from '@/jsons/navproducts';
import { EachElement } from '@/utils/Each';
import React, { useState } from 'react';
import WalletIcon2 from '@/components/icons/WalletIcon2';
import Image from 'next/image';

const ProductMegaMenu = ({ open }) => {

    const [activeProduct, setActiveProduct] = useState(products[0]);

    const handleProductClick = (product) => {
        setActiveProduct(product);
    };

    const colors = [
        '#DE4897',
        '#8E48EF',
        '#2193F1',
        '#42BD53',
        '#8BBE1B',
        '#1BB580'
    ];

    return (
        <div className={`shadow-soft-xl absolute duration-500 ${open ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'} hidden lg:block top-full right-0 overflow-hidden bg-white max-w-6xl mx-auto left-0 z-20 rounded-[2rem] p-2 shadow-soft-xl tracking-tight`}>

            <div className="grid grid-cols-12">
                <div className="col-span-4 bg-[#F5F5F5] rounded-l-3xl mr-5 p-5 transition-all duration-300">
                    <div className="space-y-3.5">
                        <EachElement of={products} render={(item, index) => (
                            <div
                                key={index}
                                className={`cursor-pointer group relative py-3 px-4 shadow-slate-250 rounded-lg transition-all duration-300 ${activeProduct === item ? 'bg-white shadow-lg' : 'bg-[#FBFBFB]'}`}
                                onClick={() => handleProductClick(item)}
                            >
                                <h2 className="text-sm font-semibold">{item.name}</h2>
                                <p className="pt-1.5 text-[#344054] text-xs">{item.desc}</p>
                            </div>
                        )} />
                    </div>
                </div>

                <div className="col-span-8 p-5 transition-all duration-300">
                    <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                            <EachElement of={activeProduct?.sub} render={(item, index) => {
                                const colorIndex = index % colors.length;
                                const color = colors[colorIndex];

                                return (
                                    <Link href="#" key={index} className="py-2 transition-all duration-300">
                                        <div className="flex items-center gap-x-2">
                                            <Image src={item?.image} alt={item.name} width={24} height={24} />
                                            {/* <WalletIcon2 width={22} height={22} color={color} /> */}
                                            <h3 className="text-sm font-semibold" style={{ color: color }}>{item.name}</h3>
                                        </div>
                                        <p className="pt-3 text-xs text-[#344054] w-[90%] transition-all duration-300">{item.desc}</p>
                                    </Link>
                                );
                            }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductMegaMenu;
