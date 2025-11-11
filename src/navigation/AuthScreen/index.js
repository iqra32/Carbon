import React, { useEffect } from 'react';

import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import AuthStack from './AuthStack';
import { Theme } from '../../libs';


export default function AppNavigation() {
  const user = useSelector((state) => state?.userReducer?.user);

  let isDarkMode = false;
  const { colors } = Theme;
  const MyTheme = {
    dark: false,
    ...DefaultTheme,
    colors: {
      primary: colors.primary,
      background: isDarkMode ? colors.background : colors.white,
     Text: isDarkMode ? colors.black : colors.black,
     Subtitle: isDarkMode ? colors.lightblack : colors.lightblack,
     iconcolor: isDarkMode ? colors.black60 : colors.black60,
    },
  };


  return (
    // 
    <NavigationContainer theme={MyTheme} >
       <AuthStack />
    </NavigationContainer>
  );
}
