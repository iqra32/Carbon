import { TouchableOpacity } from 'react-native';
import { AppIcons, Responsive, Theme } from '../../libs';
const {AppFonts} = Responsive;

export const getInputFieldLogin = ({
  passwordVisible,
  setPasswordVisible,
}) => [
  {
    name: 'email',
    placeholder: 'Email', 
    keyboardType: 'email-address',
    autoCapitalize: 'none',
  },
  {
    name: 'password',
    placeholder: 'Password', 
    secureTextEntry: !passwordVisible,   
    rightComponent: (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          setPasswordVisible(!passwordVisible);
        }}
        >
        {passwordVisible ? <AppIcons.EyeIcon
        size={AppFonts.h5}
                color={Theme.colors.black60}

        />
         : <AppIcons.EyeOffIcon
        size={AppFonts.h5}
        color={Theme.colors.black60}
        />
        }
      </TouchableOpacity>
    ),
  },
];

export const getInputForgotPassword = () => [
  {
    name: 'email',
    placeholder: 'Enter your registered email',
    keyboardType: 'email-address',
    autoCapitalize: 'none',
    title:'Email'
  },
];

export const getInputFieldSignup = ({
  passwordVisible,
  setPasswordVisible,
  confirmPasswordVisible,
  setConfirmPasswordVisible,
}) => [
  {
    name: 'email',
    placeholder: 'Email', 
    keyboardType: 'email-address',
    autoCapitalize: 'none',
  },
  {
    name: 'password',
    placeholder: 'Create a password', 
    secureTextEntry: !passwordVisible,   
    rightComponent: (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          setPasswordVisible(!passwordVisible);
        }}
        >
        {passwordVisible ? <AppIcons.EyeIcon
        size={AppFonts.h5}
                color={Theme.colors.black60}

        />
         : <AppIcons.EyeOffIcon
        size={AppFonts.h5}
        color={Theme.colors.black60}
        />
        }
      </TouchableOpacity>
    ),
  },
   {
    name: 'confirmPassword',
    placeholder: 'Confirm password', 
    secureTextEntry: !confirmPasswordVisible,   
    rightComponent: (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          setConfirmPasswordVisible(!confirmPasswordVisible);
        }}
        >
        {confirmPasswordVisible ? <AppIcons.EyeIcon
        size={AppFonts.h5}
                color={Theme.colors.black60}

        />
         : <AppIcons.EyeOffIcon
        size={AppFonts.h5}
        color={Theme.colors.black60}
        />
        }
      </TouchableOpacity>
    ),
  },
];

export const getInputFieldResetPassword = ({
  passwordVisible,
  setPasswordVisible,
  confirmPasswordVisible,
  setConfirmPasswordVisible,
}) => [
 
  {
    name: 'password',
    placeholder: 'New password', 
    secureTextEntry: !passwordVisible,   
    rightComponent: (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          setPasswordVisible(!passwordVisible);
        }}
        >
        {passwordVisible ? <AppIcons.EyeIcon
        size={AppFonts.h5}
                color={Theme.colors.black60}

        />
         : <AppIcons.EyeOffIcon
        size={AppFonts.h5}
        color={Theme.colors.black60}
        />
        }
      </TouchableOpacity>
    ),
  },
   {
    name: 'confirmPassword',
    placeholder: 'Confirm password', 
    secureTextEntry: !confirmPasswordVisible,   
    rightComponent: (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          setConfirmPasswordVisible(!confirmPasswordVisible);
        }}
        >
        {confirmPasswordVisible ? <AppIcons.EyeIcon
        size={AppFonts.h5}
                color={Theme.colors.black60}

        />
         : <AppIcons.EyeOffIcon
        size={AppFonts.h5}
        color={Theme.colors.black60}
        />
        }
      </TouchableOpacity>
    ),
  },
];