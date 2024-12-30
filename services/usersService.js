import { authFetch } from "@/actions";
import { axios } from "@/lib";
import axiosApi from "axios";

const getOrCreateWallet = async (payload, token) => {
    const response = await axios.get(`/wallet/user/${payload}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const getCurrencyConversion = async (fromAmount, fromCurrency, toCurrency, token) => {
    const response = await axios.get(`/wallet/currency/converter`, {
        params: {
            from_amount: fromAmount,
            from_currency: fromCurrency,
            to_currency: toCurrency,
        },
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const createSavings = async (payload, token) => {
    const response = await axios.post("/savings/create", payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const swapCurrency = async (payload, token) => {
    const response = await axios.post("/wallet/swap", payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const withdrawalCypto = async (payload, token) => {
    const response = await axios.post("/wallet/withdraw", payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const contactAPI = async (payload) => {
    const response = await axios.post("/contact/add", payload);
    return response.data;
};

const subscribeApi = async (payload) => {
    const response = await axios.post("/subscriber/add", payload);
    return response.data;
};

const getSavingsHistory = async (token, query) => {    
    const response = await axios.get('savings/all', {
        params: query,
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const getTransactionHistory = async (token, query) => {    
    const response = await axios.get('transaction/all', {
        params: query,
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const getSavingsBlanace = async (token) => {    
    const response = await axios.get('savings/all/summary', {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const createInvestment = async (payload) => {
    const response = await authFetch('/investment', 'POST', payload)
    return response.data;
};

const getInvestment = async () => {
    const response = await authFetch('/investment/summary')
    return response.data;
};

const verifyAccountNumber = async (account, code) => {
    const response = await axiosApi.post(
        'https://dashboard.rundeliverys.com/api/v1/paystack/validate', 
        {
            account_number: account,
            bank_code: code,
        }
    );
    return response.data;
};

const addBankAccount = async (payload) => {
    const response = await authFetch('/profile/update/bank', 'POST', payload)
    return response;
};

const getGraphData = async (params) => {
    const response = await authFetch('/analytics/graph', 'GET', null, params);
    return response.data;
};

const usersService = {
    getOrCreateWallet,
    getCurrencyConversion,
    createSavings,
    getTransactionHistory,
    getSavingsBlanace,
    getSavingsHistory,
    swapCurrency,
    withdrawalCypto,
    createInvestment,
    getInvestment,
    verifyAccountNumber,
    addBankAccount,
    getGraphData,
    contactAPI,
    subscribeApi
};

export default usersService;