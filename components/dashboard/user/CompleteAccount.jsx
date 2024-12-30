import Image from 'next/image';
import React from 'react';

const CompleteAccount = () => {
    return (
        <div className="bg-[#852ffd05] border border-[#8d3cff1e] p-2 rounded-xl w-full">

            <div className="h-full  flex-1 bg-[url('/images/completed_account.jpg')] relative bg-cover bg-center rounded-xl flex items-center flex-col justify-center">

                <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-transparent via-[rgba(0,0,0,0.47)] to-[rgba(0,0,0,0.2)]"></div>

                <Image
                    src="/images/play_icon.svg"
                    alt="Play"
                    width={33}
                    height={33}
                    className="size-14 -mt-5 cursor-pointer z-10"
                />

                <h2 className="!text-white text-xs lg:text-sm drop-shadow  font-medium absolute bottom-3 left-5">
                    Complete Account Setup
                </h2>

            </div>

        </div>
    );
};

export default CompleteAccount;
