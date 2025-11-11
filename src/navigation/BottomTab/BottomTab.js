import React from 'react';
import {  TouchableOpacity, View } from 'react-native';

import { useTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import getStyles from './Styles';
import TabBarIcon from './TabBarIcon';
import TabBarLabel from './TabBarlabel';


import HomeScreen from '../../screens/UnauthScreens/Homescreen';
import TrackCarbon from '../../screens/UnauthScreens/Trackcarbon';
import AIengine from '../../screens/UnauthScreens/AIengine';
import Profile from '../../screens/UnauthScreens/Profile';
import CustomerAddNewPackage from '../../screens/UnauthScreens/AddNew';
import { Responsive } from '../../libs';

const { getWidth, getHeight } = Responsive;
const Tab = createBottomTabNavigator();
function BottomTab() {
  const { colors } = useTheme()
  const styles = getStyles(colors)


  return (
      <View style={styles.containerWrap}>
        <Tab.Navigator
          initialRouteName="Home"
          screenOptions={({ route }) => ({
            tabBarLabelPosition: 'below-icon',
            headerShown: false,
            tabBarHideOnKeyboard: true,
            tabBarBackground: () => (
              <View style={styles.bgWrapper} />
            ),
            tabBarStyle: [styles.tabBarStyle, {
              height: getHeight(9),
            }],



            tabBarButton: (props) => (
              <TouchableOpacity
                activeOpacity={0.7}
                {...props}
              >
                {props.children}
                {props.accessibilityLargeContentTitle != "Add New" && <View style={[props.accessibilityState?.selected ? styles.bottomSelectedTabIndicator : styles.bottomUnselectedTabIndicator]} />}
              </TouchableOpacity>
            ),
            tabBarAllowFontScaling: false,
            tabBarLabel: ({ focused }) => (
              <TabBarLabel route={route} focused={focused} />
            ),
            tabBarIcon: ({ focused }) => (
              <TabBarIcon route={route} focused={focused} />
            ),

          })}>
          <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home'}} />
          <Tab.Screen name="Trackcarbon" component={TrackCarbon} options={{ title: "Track Carbon"  }} />
          <Tab.Screen name="Add New" component={CustomerAddNewPackage} />
          <Tab.Screen name="AIengine" component={AIengine} options={{ title: "Setting" }} />
          <Tab.Screen name="Profile" component={Profile} options={{ title: "Profile" }} />
        </Tab.Navigator>
      </View>
  );
}

export default BottomTab;
