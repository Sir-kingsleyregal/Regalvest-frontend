import getSymbolFromCurrency from 'currency-symbol-map';

export const formatCurrency = (amount, currency) => {
    try {
        const symbol = getSymbolFromCurrency(currency.toUpperCase());
        if (!symbol) {
            // throw new Error(`No symbol found for currency: ${currency}`);
        }
        // Format amount with symbol
        return `${symbol}${Number(amount).toLocaleString()}`;
    } catch (error) {
        // console.error("Error formatting currency:", error);
        return amount; // Fallback to returning raw amount
    }
};
