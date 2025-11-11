import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@react-navigation/native';

import getStyles from './Styles';
import { Responsive, Theme } from '../../libs';

const TabBarLabel = ({ route, focused, options }) => {
  const { colors } = useTheme()
  const styles = getStyles(colors)
  const textColor = focused ? '#2C2C2E' : '#636363';
  const fontFamily = focused ? Theme.typography.body.bold : Theme.typography.body.medium;

  if (route.name === 'Add New') return null;

  return (
    <View style={{ top: Responsive.getHeight(0.7) }}>
      <Text type={"normal"} style={[styles.iconTxt, { fontFamily, color: textColor }]}>
        {route.name}
      </Text>
    </View>
  );
};

export default TabBarLabel;
