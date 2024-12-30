import axiosConfig from "@/lib/axiosConfig";

const { authFetch } = require("@/actions");

const getUser = async (params) => {
    const response = await authFetch('/profile/users', 'GET', null, params);
    return response.data;
};

const getWallets = async (params) => {
    const response = await authFetch('/wallet/admin/user', 'GET', null, params);
    return response.data;
};

const getSavingsHistory = async (params) => {
    const response = await authFetch('/savings/admin/all', 'GET', null, params);
    return response.data;
};

const getSavingsPlan = async (params) => {
    const response = await authFetch('/savings/packages/all', 'GET', null, params);
    return response.data;
};

const addSavingsPlan = async (payload) => {
    const response = await authFetch('/savings/packages/add', 'POST', payload)
    return response;
};

const updateSavingsPlan = async (payload) => {
    const response = await authFetch('/savings/packages/update', 'POST', payload)
    return response;
};

const deletePlan = async (payload) => {
    const response = await authFetch('/savings/packages/delete', 'POST', payload)
    return response;
};

const getUserDetail = async (params) => {
    const response = await authFetch(`/profile/users?user_id=${params?.id}`);
    return response.data;
};

const aprpoveKYC = async (payload) => {
    const response = await authFetch('/profile/kyc/approve', 'POST', payload)
    return response;
};

const getTransactionHistory = async (token, query) => {    
    const response = await axiosConfig.get('transaction/admin/all', {
        params: query,
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const getFaq = async (token) => {
    const response = await axiosConfig.get('faq/all', {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const addFaq = async (payload, token) => {
    const response = await axiosConfig.post('/faq/add', payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const deleteFaq = async (payload, token) => {
    const response = await axiosConfig.post('/faq/delete', payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const updateFAQ = async (payload, token) => {
    const response = await axiosConfig.post('/faq/update', payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

// SETTINGS
const getSettings = async () => {
    const response = await axiosConfig.get('profile/company-details');
    return response.data;
};

const updateSettings = async (payload, token) => {
    const response = await axiosConfig.post('/profile/update/details', payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

// INVESTMENT
const getInvestmentHistory = async (params) => {
    const response = await authFetch('/investment/admin/all', 'GET', null, params);
    return response.data;
};

// INVESTMENT CATEGORY
const getInvestmentCategory = async (params) => {
    const response = await authFetch('/investment/category/all', 'GET', null, params);
    return response.data;
};

const addInvesmentCategory = async (payload) => {
    const response = await authFetch('/investment/category/add', 'POST', payload)
    return response;
};

const editInvesmentCategory = async (payload) => {
    const response = await authFetch('/investment/category/update', 'POST', payload)
    return response;
};

const deleteInvestmentCategory = async (payload) => {
    const response = await authFetch('/investment/category/delete', 'POST', payload)
    return response;
};

// INVESTMENT PACKAGE
const getInvestmentPackages = async (params) => {
    const response = await authFetch('/investment/package/all', 'GET', null, params);
    return response.data;
};

const addInvesmentPackage = async (payload) => {
    const response = await authFetch('/investment/package/add', 'POST', payload)
    return response;
};

const updateInvesmentPackage = async (payload) => {
    const response = await authFetch('/investment/package/update', 'POST', payload)
    return response;
};

const deleteInvestmentPackage = async (payload) => {
    const response = await authFetch('/investment/package/delete', 'POST', payload)
    return response;
};

// Subscribers
const getSubscribers = async (params) => {
    const response = await authFetch('/subscriber', 'GET', null, params);
    return response.data;
};

const getContacts = async (params) => {
    const response = await authFetch('/contact', 'GET', null, params);
    return response.data;
};

const deleteContact = async (payload) => {
    const response = await authFetch('/contact/delete', 'POST', payload)
    return response;
};

// TESTIMONIAL
const getTestimonial = async () => {
    const response = await authFetch('/testimonial', 'GET');
    return response.data;
};

const deleteTestimonial = async (payload) => {
    const response = await authFetch('/testimonial/delete', 'POST', payload)
    return response;
};

const AddTestimonial = async (payload) => {
    const response = await authFetch('/testimonial/add', 'POST', payload)
    return response;
};

const UpdateTestimonial = async (payload) => {
    const response = await authFetch('/testimonial/update', 'POST', payload)
    return response;
};

const adminService = {
    getUser,
    getUserDetail,
    aprpoveKYC,
    getWallets,
    getTransactionHistory,
    getFaq,
    addFaq,
    deleteFaq,
    updateFAQ,
    getSettings,
    updateSettings,
    getSavingsHistory,
    getSavingsPlan,
    addSavingsPlan,
    deletePlan,
    updateSavingsPlan,
    getInvestmentHistory,
    getInvestmentCategory,
    addInvesmentCategory,
    deleteInvestmentCategory,
    editInvesmentCategory,
    getInvestmentPackages,
    addInvesmentPackage,
    deleteInvestmentPackage,
    updateInvesmentPackage,
    getSubscribers,
    getContacts,
    deleteContact,
    getTestimonial,
    deleteTestimonial,
    AddTestimonial,
    UpdateTestimonial
}

export default adminService