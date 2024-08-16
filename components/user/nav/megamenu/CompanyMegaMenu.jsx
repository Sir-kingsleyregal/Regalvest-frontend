import Link from 'next/link';
import companyLinks from '@/jsons/companyLinks'
import { EachElement } from "@/utils/Each";

const CompanyMegaMenu = ({ open }) => {


    return (
        <div className={`shadow-soft-xl absolute duration-500 ${open ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'} hidden lg:block top-full right-0 overflow-hidden bg-white max-w-3xl mx-auto left-0 z-20 rounded-[2rem] px-3 py-4 shadow-soft-xl`}>

            <div className="space-y-3">
                <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    <EachElement of={companyLinks} render={(item, index) => (
                        <Link href={item.link} className="py-3 transition-all duration-300 bg-[#FBFBFB] hover:bg-white p-4 rounded-xl hover:shadow-soft-xl tracking-tight">
                            <h3 className="text-sm font-semibold">{item.name}</h3>
                            <p className="pt-2 text-xs text-[#344054] w-[90%] transition-all duration-300">{item.desc}</p>
                        </Link>
                    )} />
                </div>
            </div>

        </div>
    );
};

export default CompanyMegaMenu;
