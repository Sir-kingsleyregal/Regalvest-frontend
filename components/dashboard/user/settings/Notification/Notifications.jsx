import React from "react";
import Subscriptions from "./Subscriptions";
import NotificationTable from "./NotificationTable";

const Notifications = () => {

  return (
    <div className="w-full tracking-tight">

      <div className="border border-gray-300 py-5 rounded-lg mb-5">

        <div className="flex items-center justify-between md:px-5 px-3 gap-y-4">
          <h1 className='text-blue font-semibold text-sm'>Notifications</h1>
          <button
            className="btn text-orange bg-[#FEEAEA] text-xs rounded-[8px] py-2 px-4"
          >
            Disable All
          </button>
        </div>

        <hr className="w-full my-5" />

        <div className="md:px-5 px-3">

          <NotificationTable />

        </div>

      </div>

      <Subscriptions />

    </div>
  );
};

export default Notifications;
