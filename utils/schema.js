import * as Yup from 'yup';

export const LoginSchema = Yup.object({
  email: Yup.string().email('Email address is invalid').required('Email address is required'),
  password: Yup.string().required('Password is required')
});

export const RegisterSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  password: Yup.string().min(8, 'Password must be at least 8 characters').required('Password is required'),
  phone: Yup.string().required('Phone is required'),
});

export const ForgotPasswordSchema = Yup.object({
  email: Yup.string().email('Email address is invalid').required('Email address is required'),
});

export const ResetPasswordSchema = Yup.object({
  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: Yup.string()
    .required('Confirm password is required')
    .oneOf([Yup.ref('password'), null], 'Passwords must match'),
});

export const DebitCardSchema = Yup.object().shape({
  name: Yup.string()
    .required('Cardholder name is required'), // Validate cardholder name as a string and require it

  number: Yup.string()
    .matches(/^\d{16}$/, 'Card number must be 16 digits') // Validate card number as a 16-digit string
    .required('Card number is required'),

  year: Yup.number()
    .min(new Date().getFullYear(), 'Card expiration year must be current year or later') // Validate expiration year as a number, ensuring it's the current year or later
    .required('Card expiration year is required'),

  month: Yup.number()
    .min(1, 'Card expiration month must be between 1 and 12')
    .max(12, 'Card expiration month must be between 1 and 12') // Validate expiration month as a number between 1 and 12
    .required('Card expiration month is required'),

  cvc: Yup.string()
    .matches(/^\d{3,4}$/, 'Card CVC must be 3 or 4 digits') // Validate CVC as a 3 or 4-digit string
    .required('Card CVC is required'),
});

export const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name is required'),
  message: Yup.string()
    .required('Message is required'),
  email: Yup.string().email('Email address is invalid').required('Email address is required'),
  phone: Yup.string().required('Phone is required'),
});

export const savingsSchema = Yup.object().shape({
  convert_to: Yup.string().required('Currency is required'),
  amount: Yup.number().required('Amount is required'),
  name: Yup.string().required('Name is required'),
  wallet_id: Yup.string().required('Source is required'),
  end_date: Yup.date().required('End date is required'),
});

export const swapSchema = Yup.object().shape({
  from_wallet: Yup.string().required('Sender wallet is required'),
  to_wallet: Yup.string().required('Receiver wallet is required'),
  from_amount: Yup.number().required('Amount is required'),
});

export const investmentSchema = Yup.object().shape({
  wallet_id: Yup.string().required('Choose a wallet required'),
  unit: Yup.number().required('Slot is required'),
  amount: Yup.string().required('Amount is required'),
});

export const PasswordChangeSchema = Yup.object({
  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters'),
  oldPassword: Yup.string()
    .required('Old password is required'),
  confirm_password: Yup.string()
    .required('Confirm password is required')
    .oneOf([Yup.ref('password'), null], 'Passwords must match'),
});

const cryptoOrMoneyRegex = /^[0-9]+(\.[0-9]+)?$/; 

export const CrytoWithdrawalschema = Yup.object().shape({
    wallet_id: Yup.string()
        .required('Select wallet'),
    receiver_address: Yup.string()
        .required('Receiver address is required')
        .matches(
            /^[a-zA-Z0-9]+$/, 
            'Receiver address must be alphanumeric'
        ),
    amount: Yup.string()
        .required('Amount is required')
        .matches(
            cryptoOrMoneyRegex,
            'Amount must be in a valid cryptocurrency or monetary format'
        ),
    narration: Yup.string()
        .required()
        .max(255, 'Narration cannot exceed 255 characters')
});