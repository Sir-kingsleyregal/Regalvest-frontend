import { LinkIcon } from '@heroicons/react/24/outline';
import React, { useRef } from 'react';
import toast from 'react-hot-toast';

const Referral = ({ user }) => {
    const referralLinkRef = useRef(null);

    const copyToClipboard = () => {
        const referralLink = referralLinkRef.current;
        referralLink.select();

        try {
            navigator.clipboard.writeText(referralLink.value);
            toast.success('Copied to clipboard!');
        } catch (err) {
            toast.error('Failed to copy:', err);
        }

        window.getSelection().removeAllRanges();
    };

    const referralURL = `${window.location.origin}/auth/signup?refCode=${user.referral_id}`;

    return (
        <div className="w-full tracking-tight">
            <div className="border border-gray-300 py-5 rounded-lg mb-5">
                <div className="md:px-5 px-3">
                    <h1 className='text-blue font-semibold text-base pb-2'>Affiliate & Referral Link</h1>
                    <p className="text-xs leading-5">Together we build an ecosystem for everything finance, democratizing digital and real-world assets, and helping people discover true financial freedom. Share your referral link or code with your family and friends; you earn 2% whenever a user you referred completes a Buy and sell transaction on our platform</p>
                </div>

                <hr className="w-full mt-3 mb-7" />

                <div className="md:px-5 px-3 w-full sm:w-[90%] md:w-[75%] lg:w-[65%]">

                    <h1 className='text-blue font-semibold text-base pb-3'>Your referral link</h1>

                    <div className="flex rounded-lg">

                        <input ref={referralLinkRef} type="text" value={referralURL} disabled className="form-control flex-1 py-2 rounded-e-none rounded-s-lg" />

                        <button type="button" onClick={copyToClipboard} className="btn btn-primary rounded-e-lg rounded-s-none text-xs flex items-center gap-x-1 px-4">
                            <LinkIcon className='w-4 h-4' />
                            Copy link
                        </button>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Referral;
