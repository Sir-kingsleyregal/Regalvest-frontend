'use client'
import BreadChrumb from "@/components/dashboard/BreadChrumb";
import Community from "@/components/dashboard/user/settings/Community";
import FaqPage from "@/components/dashboard/user/settings/FaqPage";
import General from "@/components/dashboard/user/settings/General/General";
import KYC from "@/components/dashboard/user/settings/General/KYC";
import Notifications from "@/components/dashboard/user/settings/Notification/Notifications";
import Referral from "@/components/dashboard/user/settings/Referral";
import Security from "@/components/dashboard/user/settings/Security";
import Support from "@/components/dashboard/user/settings/Support";
import axios from "axios";
import { useEffect, useState } from "react";

export default function SettingsView({ session }) {

  const { accessToken, ...user } = session?.user
  const [ banksList, setBankList ] = useState([])

  const statuses = [
    { name: 'Account', value: 'account' },
    { name: 'Privacy & Security', value: 'security' },
    { name: 'Referral', value: 'referral' },
    { name: 'FAQs', value: 'faq' },
    { name: 'Support', value: 'support' },
    // { name: 'Notifications', value: 'notification' },
    { name: 'Community', value: 'community' },
  ];
  const [activeTab, setActiveTab] = useState(statuses[0].value);

  const handleTabClick = (status) => {
    setActiveTab(status);
  };

  const fetchBanksList = async () => {
    const response = await axios.get('https://api.paystack.co/bank?country=nigeria')
    const formattedBanks = response?.data?.data?.map((bank) => ({
      value: bank.code,
      label: bank.name,
    }));
    setBankList(formattedBanks);
  }

  useEffect(() => {
    fetchBanksList()
  }, [])

  return (
    <>

      <BreadChrumb title="Settings" desc="Designed to help you own your future" />

      <div className="relative w-full flex flex-col min-w-0 break-words py-5 bg-white shadow-soft-xl rounded-lg bg-clip-border mt-3">

        <div className="border-b pb-3">

          <div className="p-3 md:p-5 flex items-center justify-between flex-wrap">

            <div className="bg-white border border-[#A3AED0] mb-3 md:mb-0 w-[100%] md:max-w-max p-1 rounded-lg">
              <div className="flex flex-wrap space-x-1">
                {statuses.map((status) => (
                  <div
                    key={status}
                    className={`cursor-pointer text-[12px] ${activeTab === status.value
                      ? 'bg-[#E0E5F2] text-blue rounded-lg px-5 transition-all duration-300'
                      : 'bg-white text-[#A3AED0]'
                      } p-2 transition-all duration-300 font-medium`}
                    onClick={() => handleTabClick(status.value)}
                  >
                    {status.name.charAt(0).toUpperCase() + status.name.slice(1)}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        <div className="pt-5 pb-1 p-3 md:p-5">

          {/* GENERAL */}
          {activeTab === 'account' && <General banksList={banksList} token={accessToken} user={user} />}

          {/* KYC */}
          {activeTab === 'kyc' && <KYC user={user} token={accessToken} /> }

          {/* SECURITY */}
          {activeTab === 'security' && <Security token={accessToken}/>}

          {/* Referral */}
          {activeTab === 'referral' && <Referral user={user} /> }

          {/* Faqs */}
          {activeTab === 'faq' && <FaqPage /> }

          {/* Support */}
          {activeTab === 'support' && <Support /> }

          {/* NOTIFICATION */}
          {activeTab === 'notification' && <Notifications />}

          {/* Community */}
          {activeTab === 'community' && <Community /> }

        </div>

      </div>

    </>
  );
}
