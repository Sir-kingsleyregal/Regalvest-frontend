'use client'

import Image from 'next/image';
import Link from 'next/link';
import { Form, Formik } from 'formik';
import { ResetPasswordSchema } from '@/utils/schema';
import ButtonOne from '@/components/ui/buttons/ButtonOne';
import { useEffect, useState } from 'react';
import CustomPassword from '@/components/FormElements/CustomPassword';
import { useRouter } from 'next/navigation';
import Dialog from '@/components/ui/modals/Dialog';
import { getToken } from 'next-auth/jwt';
import { getErrorMessage } from '@/utils/errorUtils';
import { destroyCookie, getCookie } from '@/lib';
import toast from 'react-hot-toast';
import authService from '@/services/authService';

const ChangePassword = () => {

    const router = useRouter()

    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)

    const closeDialog = () => {
        setOpen(false);
    };

    return (
        <>

            <div className="relative flex items-center p-0 overflow-hidden bg-center bg-cover">

                <div className="container mx-auto z-1">

                    <div className="relative flex flex-wrap">

                        <div className="relative flex flex-col w-full max-w-full px-6 mx-auto lg:mx-12 py-10 min-h-screen">

                            <div className="mb-4">
                                <a onClick={() => router.back()} className='flex items-center text-sm text-dark' href='javascript:void(0)'> <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4 mr-2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                                </svg>
                                    <span className=' tracking-tight'>Back to previous page</span> </a>
                            </div>

                            <div className="relative shrink-0 md:flex-0 w-full sm:w-[65%] md:w-[55%]  lg:w-[45%] xl:w-[35%] m-auto flex justify-center flex-col sm:pt-10 min-w-0 break-words bg-transparent border-0 shadow-none py-10">

                                <div className="pb-5 items-center text-center m-auto">
                                    <Image
                                        src='/images/logo.svg'
                                        width={120}
                                        height={120}
                                        alt="Logo"
                                        className='text-center m-auto'
                                    />

                                    <p className='pt-4 pb-1 font-bold text-lg '>Reset your password</p>

                                    <p className="text-dark text-xs sm:text-sm">Reset your password to recover your account</p>

                                </div>


                                <div className="main mt-4">

                                    <Formik
                                        initialValues={{
                                            password: '',
                                            confirmPassword: ''
                                        }}
                                        validationSchema={ResetPasswordSchema}
                                        onSubmit={async (values, actions) => {

                                            const token = await getCookie("reset_token");
                                            console.log(token);

                                            if (!token) {
                                                toast.error("Reset token not found")
                                                router.replace("signin");
                                                return;
                                            }

                                            setLoading(true)

                                            try {

                                                const { password } = values;

                                                const response = await authService.changePassword({ password }, token);
                                                toast.success(response?.message);
                                    
                                                setOpen(true)
                                                setLoading(false)
                                    
                                                await destroyCookie('reset_token')
                                    
                                            } catch (error) {
                                    
                                                const message = getErrorMessage(error);
                                                toast.error(message);
                                    
                                            } finally {
                                                setLoading(false);
                                            }

                                        }}
                                    >

                                        {(props) => (

                                            <Form autoComplete='off'>

                                                <CustomPassword label="New Password*" name="password" placeholder="12345678@#" />

                                                <CustomPassword label="Confrim Password*" name="confirmPassword" placeholder="12345678@#" />

                                                <ButtonOne
                                                    type="submit"
                                                    color="btn-success"
                                                    className="mt-5"
                                                    loading={loading}
                                                    iconColor='text-success'
                                                >
                                                    Proceed
                                                </ButtonOne>

                                            </Form>

                                        )}

                                    </Formik>

                                </div>

                                <Link className='text-xs pt-5 text-center text-dark justify-center items-center m-auto' href="#">Have a problem? <span className='font-bold'> Contact us</span> </Link>

                            </div>


                        </div>

                    </div>


                </div>

            </div>

            <Dialog open={open} onClose={closeDialog} backdropClick={false} size="small" >

                <div className="flex justify-center flex-col gap-y-5 text-center p-10">

                    <Image src='/images/auth/success.png' width={68} height={68} className='m-auto object-cover' />

                    <p className="text-sm md:text-lg font-semibold">Password reset successful</p>

                    <ButtonOne onClick={() => {
                        router.push('signin');
                        closeDialog();
                    }}
                        type="submit"
                        color="btn-success"
                        iconColor='text-success'
                    >
                        Proceed
                    </ButtonOne>

                </div>

            </Dialog>

        </>
    );
};

export default ChangePassword;
