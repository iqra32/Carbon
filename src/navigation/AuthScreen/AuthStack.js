import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../../screens/AuthScreens/LoginScreen/LoginScreen';
import SignUp from '../../screens/AuthScreens/RegistrationScreen/SignUp';
import ForgotPassword from '../../screens/AuthScreens/ForgotPassword/ForgotPassword';

import ResetPassword from '../../screens/AuthScreens/ResetPassword/ResetPassword';

import PasswordConfirmedScreen from '../../screens/AuthScreens/PasswordConfirmedScreen/PasswordConfirmedScreen';

const Stack = createNativeStackNavigator();

function AuthStack() {

  const screens = [
    
   
    {
      name: 'LoginScreen',
      component: LoginScreen,
    },
     {
      name: 'SignUp',
      component: SignUp,
    },
     {
      name: 'ForgotPassword',
      component: ForgotPassword,
    },
    {
      name: 'ResetPassword',
      component: ResetPassword,
    },
     {
      name: 'PasswordConfirmedScreen',
      component: PasswordConfirmedScreen,
    },
    
    
  ];

  return (
    <Stack.Navigator
      initialRouteName={'LoginScreen'}
      screenOptions={{
        headerShown: false,
       
        freezeOnBlur: true,
      }}>
      {screens?.map(sc => (
        <Stack.Screen key={sc.name} name={sc.name} component={sc.component} />
      ))}
    </Stack.Navigator>
  );
}

export default AuthStack;
