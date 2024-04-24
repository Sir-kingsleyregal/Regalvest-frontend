'use client'

import Image from 'next/image';
import Link from 'next/link';
import { Form, Formik } from 'formik';
import CustomInput from '@/components/FormElements/CustomInput';
import { ForgotPassword } from '@/utils/schema';
import ButtonOne from '@/components/ui/buttons/ButtonOne';
import { useState } from 'react';
import useCountdownTimer from '@/utils/useCountdownTimer';
import { useRouter } from 'next/navigation';

const page = () => {

    const router = useRouter()

    const [successFull, setSuccessFull] = useState(false)
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)

    const { formattedTime } = useCountdownTimer(300, successFull);

    // HANDLE RESEND
    const handleResend = () => {
        alert("Done")
    }

    return (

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

                        <div className="relative shrink-0 md:flex-0 w-full md:w-6/12 lg:w-[40%] m-auto flex justify-center flex-col sm:pt-10 min-w-0 break-words bg-transparent border-0 shadow-none py-10">

                            <div className="pb-5 items-center text-center m-auto">
                                <Image
                                    src='/images/logo.svg'
                                    width={120}
                                    height={120}
                                    alt="Logo"
                                    className='text-center m-auto'
                                />

                                <p className='pt-4 font-bold text-lg '>Forget Password</p>

                            </div>


                            <div className="main">

                                {!successFull ? (

                                    <Formik
                                        initialValues={{
                                            email: '',
                                        }}
                                        validationSchema={ForgotPassword}
                                        onSubmit={async (values, actions) => {

                                            setEmail(values.email)

                                            setLoading(true)

                                            setTimeout(() => {
                                                setLoading(false)
                                                setSuccessFull(true)
                                            }, 1000);

                                        }}
                                    >

                                        {(props) => (

                                            <Form autoComplete='off'>

                                                <CustomInput label="Email address*" name="email" placeholder="example@gmail.com" />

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

                                ) : (

                                    <div className="m-auto text-center">

                                        <p className="text-dark/80 text-xs sm:text-sm mb-3 tracking-tight"> We sent a reset passsword link to your email address <span className="font-medium text-primary">{email}</span> </p>

                                        {/* EXPIRES TIMER */}
                                        <p className="text-dark/80 text-xs sm:text-sm mb-5 tracking-tight"> Expires in 5 minutes: <span className="font-semibold text-primary"> {formattedTime} </span> </p>

                                        {/* <a href="https://mail.google.com/" target="_blank" rel="noopener noreferrer">
                                            <ButtonOne
                                                type="submit"
                                                color="btn-success"
                                                className="my-7"
                                                loading={false}
                                            >
                                                Check your email
                                            </ButtonOne>
                                        </a> */}

                                        <ButtonOne onClick={() => router.push('reset')}
                                            type="submit"
                                            color="btn-success"
                                            className="my-7"
                                            loading={false}
                                        >
                                            Check your email
                                        </ButtonOne>

                                        <Link className='text-sm pt-3 text-center text-dark justify-center items-center m-auto' href="#">Didn’t receive OTP? <span onClick={handleResend} className='text-primary font-bold'> Resend code</span> </Link>

                                    </div>

                                )}

                            </div>

                            <Link className='text-xs pt-2 text-center text-dark justify-center items-center m-auto' href="#">Have a problem? <span className='font-bold'> Contact us</span> </Link>

                        </div>


                    </div>

                </div>


            </div>

        </div>

    );
};

export default page;
