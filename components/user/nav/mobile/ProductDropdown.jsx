import { ChevronDownIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import React, { useState } from "react";
import products from '@/jsons/navproducts';

const ProductDropdown = () => {
    const [drop, setDrop] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const toggleDropdown = (product) => {
        setOpenDropdown(openDropdown === product ? null : product);
    };

    const isDropdownOpen = (product) => {
        return openDropdown === product;
    };

    return (
        <div className="relative px-2">
            <Link
                href="javascript:void(0)"
                onClick={() => setDrop(!drop)}
                className="flex items-center justify-between gap-x-1 rounded-lg py-1 text-blue hover:text-blue/80 w-full"
            >
                <span>Products</span>
                <ChevronDownIcon
                    className={`w-4 h-4 transition-transform duration-300 ${drop ? "rotate-180" : ""}`}
                />
            </Link>

            <div className={`transition-all duration-300 ${drop ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}>
                <div className="relative bg-white text-xs mt-2 border-y py-2 px-2 flex flex-col">
                    {products.map((product, index) => (
                        <div key={index}>
                            <Link
                                href="javascript:void(0)"
                                onClick={() => toggleDropdown(product.name.toLowerCase())}
                                className="flex items-center justify-between gap-x-1 rounded-lg py-1 text-blue hover:text-blue/80 w-full"
                            >
                                <span>{product.name}</span>
                                <ChevronDownIcon
                                    className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen(product.name.toLowerCase()) ? "rotate-180" : ""}`}
                                />
                            </Link>

                            <div className={`transition-all duration-300 ${isDropdownOpen(product.name.toLowerCase()) ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}>
                                <div className="relative bg-white text-xs mt-2 border-y py-2 px-2 flex flex-col">
                                    {product.sub.map((submenu, subIndex) => (
                                        <Link key={subIndex} href="#">
                                            <span className="inline-block rounded-lg px-2 py-0.5 text-blue hover:text-blue/80">{submenu.name}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDropdown;
