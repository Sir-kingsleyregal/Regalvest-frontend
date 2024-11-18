import React, { useEffect, useState } from 'react'
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import Button from '@/components/ui/buttons/Button';
import EditIcon from '@/components/icons/EditIcon';
import CustomSelect from '@/components/FormElements/CustomSelect';
import TextArea from '@/components/FormElements/TextArea';
import kyc from '@/jsons/kyc'
import { EachElement } from '@/utils/Each';
import { Country, State } from 'country-state-city';
import CustomPhoneInput from '@/components/FormElements/CustomPhoneInput';
import Spinner from '@/components/loader/Spinner';
import toast from 'react-hot-toast';
import dashboardService from '@/services/dashboardService';
import { getErrorMessage } from '@/utils/errorUtils';
import { uploadFiles } from '@/lib';
import CustomFileInput from '@/components/FormElements/CustomFileInput';
import { useSession } from 'next-auth/react';

const KYC = ({ user, token }) => {

    const { data: session, update } = useSession();

    const countries = Country.getAllCountries();
    const [loading, setLoading] = useState(false)

    const [cities, setCities] = useState([]);

    const fetchCities = (countryName, setFieldValue) => {
        const country = countries.find((country) => country.name === countryName);
        if (!country) return;

        const fetchedCities = State.getStatesOfCountry(country.isoCode);
        setCities(fetchedCities);

        const userCity = user?.kyc?.city || '';

        if (userCity) {
            const matchedCity = fetchedCities.find((city) => city.name == userCity);
            if (matchedCity) {
                setFieldValue('city', matchedCity.name);
            }
        }
    };


    const validationSchema = Yup.object().shape({
        kycName: Yup.string().required('Full name is required'),
        kycPhone: Yup.string().required('Phone number is required'),
        country: Yup.string().required('Country is required'),
        city: Yup.string().required('City is required'),
        occupation: Yup.string().required('Employment detail is required'),
        dob: Yup.date().required('Date of Birth is required').nullable(),
        kyc_file_type: Yup.string().required('Document Type is required'),
        file: Yup.mixed().required('Proof of ID is required'),
        address: Yup.string().required('Address is required')
    });

    return (
        <div className='w-full'>

            <Formik
                enableReinitialize
                initialValues={{
                    kycName: user?.name || '',
                    kycPhone: user?.phone || '',
                    country: user?.kyc?.country || '',
                    city: user?.kyc?.city || '',
                    occupation: user?.kyc?.occupation || '',
                    dob: user?.kyc?.date_of_birth || '',
                    kyc_file_type: user?.kyc?.file_type || '',
                    file: null,
                    address: user?.kyc?.address || '',
                }}
                validationSchema={validationSchema}
                onSubmit={async (values, actions) => {

                    setLoading(true)

                    try {

                        let cleanImageUrl = null;

                        if (values.file) {
                            cleanImageUrl = await uploadFiles(values.file, token);
                        }

                        const { file, ...filteredValues } = values;

                        const data = {
                            ...filteredValues,
                            ...(cleanImageUrl && { kyc_url: cleanImageUrl[0] })
                        };

                        const response = await dashboardService.updateKYC(data, token);

                        await update({
                            ...session,
                            user: {
                                ...session.user,
                                kyc: response.data
                            },
                        });

                        toast.success(response?.message || 'KYC updated successfully');

                    } catch (error) {

                        const message = getErrorMessage(error);
                        toast.error(message || 'An error occurred while updating your KYC.');

                    } finally {
                        setLoading(false);
                    }

                }}
            >
                {({ values, setFieldValue, errors, touched }) => {

                    useEffect(() => {
                        if (values.country) {
                            fetchCities(values.country, setFieldValue);
                            setFieldValue('city', user?.kyc?.city || '');
                        }
                    }, [values.country, user?.kyc?.city, setFieldValue]);

                    return (

                        <Form autoComplete='off'>

                            <div className="border border-gray-300 p-3 md:p-5 rounded-lg mb-5 w-full">

                                <p className="text-xs tracking-tight text-gray-500 mb-5"> <span className="font-semibold text-black">Know Your Customer Information -</span> We collect your information to protect you from fraud as well as to comply with local laws and regulations. </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Full name*" name="kycName" type="text" disabled />

                                    <CustomPhoneInput className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="kycPhone" label="Contact information*" disabled={true} />

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="country" label="Country*">
                                        <option value="" selected disabled> Select Country </option>
                                        <EachElement of={countries} render={(country) => (
                                            <option key={country.isoCode} value={country.name}> {country.name} </option>
                                        )} />
                                    </CustomSelect>

                                    <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="city" label="City*">
                                        <option value="" selected disabled> Select City </option>
                                        <EachElement of={cities} render={(city) => (
                                            <option key={city.name} value={city.name}> {city.name} </option>
                                        )} />
                                    </CustomSelect>

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Employment Details (Occupation)*" name="occupation" type="text" />

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Date of Birth*" name="dob" type="date" />

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomSelect className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]' name="kyc_file_type" label="Document Type*">
                                        <option value="" selected disabled> Select Document Type </option>
                                        <EachElement of={kyc} render={(item, index) => (
                                            <option value={item} className='capitalize'> {item} </option>
                                        )} />
                                    </CustomSelect>

                                    <CustomFileInput
                                        label="Proof of ID*"
                                        name="file"
                                        setFieldValue={setFieldValue}
                                        className="py-1.5 rounded-[8px] text-blue font-medium bg-[#F4F6FB]"
                                    />

                                </div>

                                <TextArea label="Address Details" placeholder="Type your address..." name="address" className="h-32 rounded-[8px] text-blue font-medium bg-[#F4F6FB]" />

                                <Button type='submit' className='btn-blue'>
                                    {loading ? (
                                        <Spinner className='w-4 h-4' />
                                    ) : (
                                        <EditIcon className='w-4 h-4' />
                                    )}
                                    <span>Submit KYC</span>
                                </Button>

                            </div>

                        </Form>

                    )
                }}
            </Formik>

        </div>
    )
}

export default KYC