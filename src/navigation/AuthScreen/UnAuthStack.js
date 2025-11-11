import React, {useEffect} from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import BottomTab from './BottomTab/BottomTab';
import BeautyScreen from '../screens/UnAuthScreens/BeautyScreen/BeautyScreen';
import HairScreen from '../screens/UnAuthScreens/HairScreen/HairScreen';
import DayScreen from '../screens/UnAuthScreens/DayScreen/DayScreen';
import DateScreen from '../screens/UnAuthScreens/DateScreen/DateScreen';
import BeautyServiceScreen from '../screens/UnAuthScreens/BeautyServiceProvider/BeautyServiceScreen';
import HairServiceProvider from '../screens/UnAuthScreens/HairServiceProvider/HairServiceProvider';
import PaymentMethod from '../screens/UnAuthScreens/PaymentMethod/PaymentMethod';
import OneToOneChat from '../screens/UnAuthScreens/OneToOneChat/OneToOneChat';
import AdressScreen from '../screens/UnAuthScreens/AdressScreen/AdressScreen';
import ServiceforOther from '../screens/UnAuthScreens/ServicesforOther/ServiceforOther';
import AllRatingScreen from '../screens/UnAuthScreens/AllRatingScreen/AllRatingScreen';
import NotificationScreen from '../screens/UnAuthScreens/NotificationScreen/NotificationScreen';
import EditAccount from '../screens/UnAuthScreens/EditAccount/EditAccount';
import SelectLanguage from '../screens/UnAuthScreens/SelectLanguage/SelectLanguage';
import PrivacyPolicy from '../screens/UnAuthScreens/PrivacyPolicy/PrivacyPolicy';
import TermsandCondition from '../screens/UnAuthScreens/TermsandCondition/TermsandCondition';
import HelpCenter from '../screens/Help Center/HelpCenter';
import MyPaymentScreen from '../screens/MyPaymentsScreen/MyPaymentScreen';
import ViewReviewScreen from '../screens/UnAuthScreens/ViewReviewScreen/ViewReviewScreen';
import {useDispatch, useSelector} from 'react-redux';
import {requestUserPermission} from '../utils/NotificationServices';
import {mutationHandler} from '../services/mutations/mutationHandler';
import {EndPoints} from '../services/EndPoints';
import {dispatchDeviceToken} from '../redux/slices/userSlice';
import EmailUnverifiedScreen from '../screens/UnAuthScreens/EmailUnverifiedScreen/EmailUnverifiedScreen';
import EmailVarificcation from '../screens/UnAuthScreens/EmailVarificcation/EmailVarificcation';
import DisableUserProfile from '../screens/UnAuthScreens/DisableUserProfile/DisableUserProfile';
import ImagePreview from '../screens/UnAuthScreens/ImagePreview/ImagePreview';
import ProviderDetailScreen from '../screens/UnAuthScreens/ProviderDetialScreen/ProviderDetailScreen';
import BookingDetailScreen from '../screens/UnAuthScreens/BookingDetailScreen/BookingDetailScreen';

function UnAuthStack() {
  const Stack = createNativeStackNavigator();
  const screens = [
    {
      name: 'BeautyScreen',
      component: BeautyScreen,
    },
    {
      name: 'BottomTab',
      component: BottomTab,
    },

    {
      name: 'HairScreen',
      component: HairScreen,
    },
    {
      name: 'DayScreen',
      component: DayScreen,
    },
    {
      name: 'DateScreen',
      component: DateScreen,
    },
    {
      name: 'BeautyServiceScreen',
      component: BeautyServiceScreen,
    },
    {
      name: 'HairServiceProvider',
      component: HairServiceProvider,
    },
    {
      name: 'PaymentMethod',
      component: PaymentMethod,
    },
    {
      name: 'OneToOneChat',
      component: OneToOneChat,
    },
    {
      name: 'AdressScreen',
      component: AdressScreen,
    },
    {
      name: 'ServiceforOther',
      component: ServiceforOther,
    },
    {
      name: 'AllRatingScreen',
      component: AllRatingScreen,
    },
    {
      name: 'NotificationScreen',
      component: NotificationScreen,
    },
    {
      name: 'EditAccount',
      component: EditAccount,
    },

    {
      name: 'SelectLanguage',
      component: SelectLanguage,
    },
    {
      name: 'PrivacyPolicy',
      component: PrivacyPolicy,
    },
    {
      name: 'TermsandCondition',
      component: TermsandCondition,
    },
    {
      name: 'HelpCenter',
      component: HelpCenter,
    },
    {
      name: 'MyPaymentScreen',
      component: MyPaymentScreen,
    },
    {
      name: 'ViewReviewScreen',
      component: ViewReviewScreen,
    },
    {
      name: 'EmailUnverifiedScreen',
      component: EmailUnverifiedScreen,
    },
    {
      name: 'EmailVarificcation',
      component: EmailVarificcation,
    },
    {
      name: 'DisableUserProfile',
      component: DisableUserProfile,
    },
    {
      name: 'ImagePreview',
      component: ImagePreview,
    },
    {
      name: 'ProviderDetailScreen',
      component: ProviderDetailScreen,
    },
    {
      name: 'BookingDetailScreen',
      component: BookingDetailScreen,
    },
  ];
  

  return (
    <Stack.Navigator
      initialRouteName="BottomTab"
      screenOptions={{
        headerShown: false,
        // statusBarAnimation: 'fade',
        // animation: 'slide_from_bottom',
        // orientation: 'default',
        freezeOnBlur: true,
      }}>
      {screens?.map(sc => (
        <Stack.Screen key={sc.name} name={sc.name} component={sc.component} />
      ))}
    </Stack.Navigator>
  );
}

export default UnAuthStack;
