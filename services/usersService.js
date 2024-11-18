import { axios } from "@/lib";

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

const getTransactionHistory = async (token) => {
    const response = await axios.get('savings/all', {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const usersService = {
    getOrCreateWallet,
    getCurrencyConversion,
    createSavings,
    getTransactionHistory
};

export default usersService;