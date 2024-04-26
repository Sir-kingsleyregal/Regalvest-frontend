import React, { useState } from "react";

const Subscriptions = () => {

    const [subscriptions, setSubscriptions] = useState({
        salesPromotions: true,
        productUpdates: false,
        newsletter: false,
    });

    const handleSubscriptionChange = (subscriptionName) => {
        setSubscriptions((prevSubscriptions) => ({
            ...prevSubscriptions,
            [subscriptionName]: !prevSubscriptions[subscriptionName],
        }));
    };

    const handleUnsubscribeAll = () => {
        setSubscriptions({
            salesPromotions: false,
            productUpdates: false,
            newsletter: false,
        });
    };

    return (
        <div className="border border-gray-300 py-5 rounded-lg mb-3">
            <div className="flex items-center justify-between md:px-5 px-3 gap-y-4">
                <h1 className='text-blue font-semibold'>Subscriptions</h1>
                <button
                    className="btn btn-primary text-xs rounded-[8px] py-2 px-4"
                    onClick={handleUnsubscribeAll}
                >
                    Unsubscribe All
                </button>
            </div>
            <hr className="w-full my-5" />
            <div className="md:px-5 px-3">
                <SubscriptionToggle
                    name="salesPromotions"
                    label="Sales & Promotions"
                    description="We only notify you for significant promotions"
                    checked={subscriptions.salesPromotions}
                    onChange={handleSubscriptionChange}
                />
                <hr className="w-full my-5" />
                <SubscriptionToggle
                    name="productUpdates"
                    label="Product updates"
                    description="Changes in our product that related to your account"
                    checked={subscriptions.productUpdates}
                    onChange={handleSubscriptionChange}
                />
                <hr className="w-full my-5" />
                <SubscriptionToggle
                    name="newsletter"
                    label="Newsletter"
                    description="Updates and latest news about the product"
                    checked={subscriptions.newsletter}
                    onChange={handleSubscriptionChange}
                />
            </div>
        </div>
    );
};

const SubscriptionToggle = ({
    name,
    label,
    description,
    checked,
    onChange,
}) => {
    return (
        <div className="flex items-center justify-between flex-wrap">
            <div className="">
                <p className="font-medium text-blue">{label}</p>
                <p className="text-xs font-light text-lightGray">{description}</p>
            </div>
            <div className="flex items-center mt-3 md:mt-0">
                <input
                    type="checkbox"
                    id={name}
                    className="flex items-center
          relative shrink-0 w-[3.25rem] h-7 bg-gray-400 checked:bg-none ring-0 focus:ring-0 checked:bg-green-600 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 checked:hover:bg-green-600 checked:focus:bg-green-600
          before:inline-block before:w-6 before:h-6 before:bg-white before:translate-x-0 checked:before:translate-x-full before:shadow before:rounded-full before:transform before:ring-0 before:transition before:ease-in-out before:duration-200"
                    onChange={() => onChange(name)}
                    checked={checked}
                />
            </div>
        </div>
    );
};

export default Subscriptions;
