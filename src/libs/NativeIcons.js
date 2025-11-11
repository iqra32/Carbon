import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';


import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import Feather from 'react-native-vector-icons/Feather';

import Theme from './Theme.json';

const createIcon =
  (iconComponent, iconName) =>
  ({onPress, size, color, disabled}) =>
    (
      <TouchableOpacity
        disabled={disabled || false}
        style={styles(size || 18).wrapper}
        onPress={onPress}>
        {React.createElement(iconComponent, {
          name: iconName,
          color: color || Theme.colors.iconColor,
          size: size || 18,
        })}
      </TouchableOpacity>
    );

const AppIcons = {
  EyeIcon: createIcon(MaterialCommunityIcons, 'eye-outline'),
  EyeOffIcon: createIcon(MaterialCommunityIcons, 'eye-off-outline'),
  check:createIcon(Feather, 'check'),
 

};

export default AppIcons;

const styles = width =>
  StyleSheet.create({
    wrapper: {
      width: width + 4,
      padding: 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
