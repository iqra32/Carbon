// NativeButton.js
import React from 'react';
import { TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './NativeButtonStyles';
import { Theme } from '../../libs';
import Text from '../CustomText/Text';

const NativeButton = ({
  onPress,
  title,
  containerStyle,
  titleStyle,
  disabled,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      disabled={disabled}
      onPress={onPress}
      style={containerStyle}>
      <LinearGradient
        colors={[Theme.colors.primary, Theme.colors.secondary]} 
        start={{ x: 0, y: 0}}
          angleCenter={{x: 0, y: 0}}

        end={{ x: 1, y: 0}}
        style={[styles.button, disabled && { opacity: 0.6 }]}>
        <Text type='link' style={[styles.buttonText, titleStyle]}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default NativeButton;
