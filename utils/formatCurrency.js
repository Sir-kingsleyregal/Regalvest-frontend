import getSymbolFromCurrency from 'currency-symbol-map';
import cryptoData from '@/jsons/currency';

export const formatCurrency = (amount, currency, callback) => {
    const upperCurrency = currency.toUpperCase();

    const fiatSymbol = getSymbolFromCurrency(upperCurrency);
    if (fiatSymbol) {
        const formattedValue = `${fiatSymbol}${Number(amount).toLocaleString()}`;
        if (typeof callback === 'function') {
            callback(formattedValue);
        }
        return formattedValue;
    }

    const cryptoEntry = cryptoData.find((crypto) => crypto.symbol.toUpperCase() === upperCurrency);
    if (cryptoEntry) {
        const formattedValue = `${upperCurrency} ${Number(amount).toLocaleString()} (${cryptoEntry.name})`;
        if (typeof callback === 'function') {
            callback(formattedValue);
        }
        return formattedValue;
    }

    const fallbackValue = `${amount} ${currency}`;
    if (typeof callback === 'function') {
        callback(fallbackValue);
    }
    return fallbackValue;
};
