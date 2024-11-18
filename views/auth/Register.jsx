'use client'
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image'
import { Form, Formik } from 'formik';
import CustomInput from '@/components/FormElements/CustomInput';
import CustomPassword from '@/components/FormElements/CustomPassword';
import ButtonOne from '@/components/ui/buttons/ButtonOne';
import Google from '@/public/images/auth/google.png'
import Facebook from '@/public/images/auth/facebook.png'
import Apple from '@/public/images/auth/apple.png'
import SocialButton from '@/components/ui/buttons/SocialButton';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';
import { RegisterSchema } from '@/utils/schema';
import AuthBg from '@/components/auth/AuthBg';
import { useRouter, useSearchParams } from 'next/navigation';
import authService from '@/services/authService';
import toast from 'react-hot-toast';
import { getErrorMessage } from '@/utils/errorUtils';

const Register = () => {

    const router = useRouter()
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(false)

    const [referralCode, setReferralCode] = useState('');
    
    useEffect(() => {
        const refCode = searchParams.get('refCode');
        if (refCode) {
            setReferralCode(refCode);
        }
    }, [searchParams]);

    return (
        <div className="relative flex items-center p-0 overflow-hidden">

            <div className="relative flex flex-wrap lg:flex-nowrap w-full min-h-screen">

                {/* AUTH BG */}
                <AuthBg />

                <div className="lg:ml-[52%] 2xl:ml-[47%] mx-auto px-3 w-[95%] xl:px-16 md:w-7/12 lg:w-[45%] py-12 2xl:py-32 h-full">

                    <div className="pb-8">

                        <Link href='/'>
                            <Image src='/images/logo.svg'
                                width={168}
                                height={41}
                                alt="Logo" />
                        </Link>

                        <h2 className="text-4xl text-dark font-medium tracking-tighter mt-7">
                            Join RegalVest Today
                        </h2>

                        <Link className='text-xs pt-4' href="signin">Already have an account? <span className='text-primary font-bold'>Sign in</span> </Link> <br /> <br />

                        <div className="main w-full mt-5">

                            <Formik
                                enableReinitialize
                                initialValues={{
                                    name: '',
                                    email: '',
                                    password: '',
                                    phone: '',
                                    referral: referralCode || '',
                                }}
                                validationSchema={RegisterSchema}
                                onSubmit={async (values, actions) => {

                                    setLoading(true);

                                    try {

                                        const submissionValues = { ...values };

                                        if (!submissionValues.referral) {
                                            delete submissionValues.referral;
                                        }

                                        const response = await authService.register(submissionValues);
                                        toast.success(response.message, { duration: 5000 });

                                        router.push('verify-email')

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

                                        <CustomInput label="Full name" name="name" type="text" placeholder="John Doe" />

                                        <CustomInput label="Email address" name="email" type="email" placeholder="example@gmail.com" />

                                        <CustomPhoneInput name="phone" label="Mobile Number*" />

                                        <CustomPassword label="Password" name="password" placeholder="Password" />

                                        <CustomInput label="Referral (Optional)" name="referral" type="text" placeholder="Paste your referral code" />

                                        <ButtonOne
                                            type="submit"
                                            color="btn-success"
                                            className="mt-8"
                                            loading={loading}
                                            iconColor='text-success'
                                        >
                                            Sign up on RegalVest
                                        </ButtonOne>

                                    </Form>

                                )}

                            </Formik>

                        </div>

                        {/* LOGIN OR REGISTER ALT */}

                        <div className="flex items-center py-3">
                            <div className="border border-gray-300 w-full"></div>
                            <p className="text-center text-xs mx-5">OR</p>
                            <div className="border border-gray-300 w-full"></div>
                        </div>

                        <div className="mt-4">

                            <p className='text-xs text-dark mb-5 tracking-tight text-center'>Sign up with google, apple and facebook</p>

                            <div className="flex items-center justify-center gap-x-5">

                                <SocialButton
                                    logo={Google}
                                    text="Continue with Google"
                                    disabled={false}
                                />

                                <SocialButton
                                    logo={Apple}
                                    text="Continue with Google"
                                    disabled={false}
                                />

                                <SocialButton
                                    logo={Facebook}
                                    text="Continue with Google"
                                    disabled={false}
                                />

                            </div>

                        </div>

                        <p className='text-xs text-dark pt-5 tracking-tight text-center'>By signing up, I confirm that I am at least 18 years old, and I agree
                            to the <Link href="/terms" className="font-medium text-primary underline">Terms of Use</Link> and <Link href="#" className="font-medium text-primary underline">Privacy Policy</Link>
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Register;
