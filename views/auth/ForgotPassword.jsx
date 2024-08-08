import Image from 'next/image';
import Link from 'next/link';
import { Form, Formik } from 'formik';
import CustomInput from '@/components/FormElements/CustomInput';
import { ForgotPasswordSchema } from '@/utils/schema';
import ButtonOne from '@/components/ui/buttons/ButtonOne';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getErrorMessage } from '@/utils/errorUtils';
import toast from 'react-hot-toast';
import authService from '@/services/authService';

const ForgotPassword = () => {

    const router = useRouter()
    const [loading, setLoading] = useState(false)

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

                            <Link href='/'>
                                <Image
                                    src='/images/logo.svg'
                                    width={120}
                                    height={120}
                                    alt="Logo"
                                    className='text-center m-auto'
                                />
                                </Link>

                                <p className='pt-4 font-bold text-lg '>Forget Password</p>

                            </div>


                            <div className="main">

                                <Formik
                                    initialValues={{
                                        email: '',
                                    }}
                                    validationSchema={ForgotPasswordSchema}
                                    onSubmit={async (values, actions) => {

                                        setLoading(true)

                                        try {

                                            const response = await authService.forgottenPassword(values);
                                            toast.success(response.message);
                                            router.push(`#verify`);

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

                            </div>

                            <Link className='text-xs pt-2 text-center text-dark justify-center items-center m-auto' href="#">Have a problem? <span className='font-bold'> Contact us</span> </Link>

                        </div>


                    </div>

                </div>


            </div>

        </div>

    );
};

export default ForgotPassword;
