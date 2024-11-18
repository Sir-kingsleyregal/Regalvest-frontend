import { formatCurrency } from '@/utils/formatCurrency';
import React from 'react';

const CurrencyFormatter = ({ amount, locale, currency }) => {
    return (
        <span>{formatCurrency(amount, locale, currency)}</span>
    );
};

export default CurrencyFormatter;
