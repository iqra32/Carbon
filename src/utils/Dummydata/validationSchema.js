import * as Yup from 'yup';

export const loginValidationSchema = Yup.object().shape({
  email: Yup.string()
    .max(30, 'Email must be at most 30 characters')
    .matches(
      /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,6}$/,
      'Please enter a valid email (e.g., example@mail.com)'
    )
    .required('Email is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters long')
    .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(
      /[0-9!@#$%^&*(),.?":{}|<>]/,
      'Password must contain at least one number or special character'
    )
    .required('Password is required'),
});

