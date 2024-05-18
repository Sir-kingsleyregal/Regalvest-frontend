import Container from '@/containers/Container';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';


const ProductMegaMenu = ({ open }) => {


    return (

        <div className={`shadow-soft-xl absolute duration-500 border-t ${open ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'} hidden lg:block top-full right-0  overflow-hidden bg-grayColor max-w-7xl mx-auto left-0 z-20`}>

            <Container>

                <div className="grid grid-cols-12">

                    <div className="col-span-6 border-r-2 border-primary py-6">
                        <div className="flex flex-col pr-5">

                            <span className="mb-2 text-sm font-semibold text-blue uppercase">Products</span>

                            <div className="border border-black/10 px-5">

                                <div className="grid grid-cols-2 gap-x-5">

                                    <div className="flex m-auto flex-col justify-center py-10 border-r pr-5">

                                        <Link className='mb-4 group transition-all ease-linear delay-300' href='#'>

                                            <div className="flex items-center gap-x-2">

                                                <ArrowRightIcon className='w-3 h-3 mr-2 hidden group-hover:block group-hover:text-primary text-black transform group-hover:translate-x-2 transition-transform duration-300' />

                                                <div className="bg-black p-0.5 rounded-full group-hover:bg-primary transform transition-transform duration-300 group-hover:translate-x-2"></div>

                                                <h2 className="text-sm font-semibold transform transition-transform duration-300 group-hover:translate-x-2 group-hover:text-primary">Save</h2>

                                            </div>

                                            <div className="border-b border-[#52525B] pt-2 w-28 group-hover:border-primary transform transition-transform duration-300 group-hover:translate-x-10"></div>

                                        </Link>

                                        <p className="text-xs tracking-tight">
                                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                        </p>

                                    </div>

                                    <div className="text-xs flex  flex-col justify-center py-10 pl-5">

                                        <Link className='mb-4 group transition-all ease-linear delay-300' href='#'>

                                            <div className="flex items-center gap-x-2">

                                                <ArrowRightIcon className='w-3 h-3 mr-2 hidden group-hover:block group-hover:text-primary text-black transform group-hover:translate-x-2 transition-transform duration-300' />

                                                <div className="bg-black p-0.5 rounded-full group-hover:bg-primary transform transition-transform duration-300 group-hover:translate-x-2"></div>

                                                <h2 className="text-sm font-semibold transform transition-transform duration-300 group-hover:translate-x-2 group-hover:text-primary">Invest</h2>

                                            </div>

                                            <div className="border-b border-[#52525B] pt-2 w-28 group-hover:border-primary transform transition-transform duration-300 group-hover:translate-x-10"></div>

                                        </Link>

                                        <p className="text-xs tracking-tight">
                                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>


                    <div className="col-span-6 border-l-2 border-primary py-6">

                        <div className="flex flex-col pl-5">

                            <span className="mb-2 text-sm font-semibold text-blue uppercase">Coming Soon</span>

                            <div className="border border-black/10 px-5">

                                <div className="grid grid-cols-2 gap-x-5">

                                    <div className="text-xs flex  flex-col justify-center py-10 border-r pr-5">

                                        <Link className='mb-4 group transition-all ease-linear delay-300' href='#'>

                                            <div className="flex items-center gap-x-2">

                                                <ArrowRightIcon className='w-3 h-3 mr-2 hidden group-hover:block group-hover:text-primary text-black transform group-hover:translate-x-2 transition-transform duration-300' />

                                                <div className="bg-black p-0.5 rounded-full group-hover:bg-primary transform transition-transform duration-300 group-hover:translate-x-2"></div>

                                                <h2 className="text-sm font-semibold transform transition-transform duration-300 group-hover:translate-x-2 group-hover:text-primary">Trade</h2>

                                            </div>

                                            <div className="border-b border-[#52525B] pt-2 w-28 group-hover:border-primary transform transition-transform duration-300 group-hover:translate-x-10"></div>

                                        </Link>

                                        <p className="text-xs tracking-tight">
                                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                        </p>

                                    </div>

                                    <div className="text-xs flex  flex-col justify-center py-10 pl-5">

                                        <Link className='mb-4 group transition-all ease-linear delay-300' href='#'>

                                            <div className="flex items-center gap-x-2">

                                                <ArrowRightIcon className='w-3 h-3 mr-2 hidden group-hover:block group-hover:text-primary text-black transform group-hover:translate-x-2 transition-transform duration-300' />

                                                <div className="bg-black p-0.5 rounded-full group-hover:bg-primary transform transition-transform duration-300 group-hover:translate-x-2"></div>

                                                <h2 className="text-sm font-semibold transform transition-transform duration-300 group-hover:translate-x-2 group-hover:text-primary">NFTs</h2>

                                            </div>

                                            <div className="border-b border-[#52525B] pt-2 w-28 group-hover:border-primary transform transition-transform duration-300 group-hover:translate-x-10"></div>

                                        </Link>

                                        <p className="text-xs tracking-tight">
                                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                                        </p>
                                        
                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>

                </div>

            </Container>

        </div>

    )
}

export default ProductMegaMenu