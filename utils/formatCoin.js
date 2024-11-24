import { formatCoin } from 'coin-format';

export const getFormattedCoin = (currency, amount) => {
  if (!amount) return '0.00';

  try {
    return formatCoin(currency, parseFloat(amount));
  } catch (error) {
    // console.error('Error formatting coin amount:', error);
    return amount; 
  }
};
