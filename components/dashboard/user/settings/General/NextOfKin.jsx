import React, { useEffect, useState } from 'react'
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import Button from '@/components/ui/buttons/Button';
import EditIcon from '@/components/icons/EditIcon';
import CustomSelect from '@/components/FormElements/CustomSelect';
import TextArea from '@/components/FormElements/TextArea';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';
import { Country, State } from 'country-state-city';
import { EachElement } from '@/utils/Each';
import dashboardService from '@/services/dashboardService';
import { getErrorMessage } from '@/utils/errorUtils';
import toast from 'react-hot-toast';
import Spinner from '@/components/loader/Spinner';
import { useSession } from 'next-auth/react';

const NextOfKin = ({ token, user }) => {

    const { data: session, update } = useSession();
    const [loading, setLoading] = useState(false)
    const countries = Country.getAllCountries();

    const [cities, setCities] = useState([]);

    const fetchCities = (countryName, setFieldValue) => {

        const country = countries.find((country) => country.name === countryName);
        
        if (!country) return;

        const fetchedCities = State.getStatesOfCountry(country.isoCode);
        setCities(fetchedCities);

        const userCity = user?.nok?.city || '';

        if (userCity) {
            const matchedCity = fetchedCities.find((city) => city.name == userCity);
            if (matchedCity) {
                setFieldValue('nok_city', matchedCity.name);
            }
        }
    };

    const validationSchema = Yup.object().shape({
        nok_name: Yup.string().required('Full name is required'),
        nok_email: Yup.string().email('Invalid email address').required('Email is required'),
        nok_phone: Yup.string().required('Phone number is required'),
        nok_country: Yup.string().required('Country is required'),
        nok_city: Yup.string().required('City is required'),
        nok_relationship: Yup.string().required('Relationship is required'),
        nok_dob: Yup.date().required('Date of Birth is required').nullable(),
        nok_address: Yup.string().required('Address is required')
    });

    return (
        <div className='w-full'>

            <Formik
                initialValues={{
                    nok_name: user?.nok?.name || '',
                    nok_email: user?.nok?.email || '',
                    nok_phone: user?.nok?.phone || '',
                    nok_country: user?.nok?.country || '',
                    nok_city: user?.nok?.city || '',
                    nok_relationship: user?.nok?.relationship || '',
                    nok_dob: user?.nok?.date_of_birth || '',
                    nok_address: user?.nok?.address || ''
                }}
                validationSchema={validationSchema}
                onSubmit={async (values, actions) => {

                    setLoading(true)

                    try {

                        const response = await dashboardService.updateNOK(values, token);
                        toast.success(response?.message)

                        await update({
                            ...session,
                            user: {
                                ...session.user,
                                nok: response.data
                            },
                        });

                    } catch (error) {

                        const message = getErrorMessage(error);
                        toast.error(message);

                    } finally {
                        setLoading(false);
                    }

                }}
            >
                {({ values, setFieldValue, errors, touched }) => {


                    useEffect(() => {
                        if (values.nok_country) {
                            fetchCities(values.nok_country, setFieldValue);
                            setFieldValue('nok_city', user?.nok?.city || '');
                        }
                    }, [values.nok_country, user?.nok?.city, setFieldValue]);

                    return (

                        <Form autoComplete='off'>

                            <div className="border border-gray-300 p-3 md:p-5 rounded-lg mb-5 w-full">

                                <p className="text-xs tracking-tight text-gray-500 mb-5"> <span className="font-semibold text-black">Next Of kin Information -</span> We collect your information to protect you from fraud as well as to comply with local laws and regulations. </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="nok_name" type="text" />

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Email Address*" name="nok_email" type="email" />

                                    <CustomPhoneInput className='h-[41px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Phone Number*" name="nok_phone" />

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Date of Birth*" name="nok_dob" type="date" />

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="nok_country" label="Country*">
                                        <option value="" selected disabled> Select Country </option>
                                        <EachElement of={countries} render={(country) => (
                                            <option key={country.isoCode} value={country.name}> {country.name} </option>
                                        )} />
                                    </CustomSelect>

                                    <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="nok_city" label="City*">
                                        <option value="" selected disabled> Select City </option>
                                        <EachElement of={cities} render={(city) => (
                                            <option key={city.name} value={city.name}> {city.name} </option>
                                        )} />
                                    </CustomSelect>

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-4">

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Relationship*" name="nok_relationship" placeholder="Enter Relationship" type="text" />

                                </div>

                                <TextArea label="Address Details" placeholder="Type your address..." name="nok_address" className="h-32 rounded-[8px] text-blue font-medium bg-[#F4F6FB]" />

                                <Button type='submit' className='btn-blue'>
                                    {loading ? (
                                        <Spinner className='w-4 h-4' />
                                    ) : (
                                        <EditIcon className='w-4 h-4' />
                                    )}
                                    <span>Submit</span>
                                </Button>

                            </div>

                        </Form>

                    )

                }}
            </Formik>

        </div>
    )
}

export default NextOfKin