import React from 'react';
import {TextInput, View} from 'react-native';

import {useTheme} from '@react-navigation/native';

import {Theme} from '../../libs';
import Text from '../CustomText/Text';
import styles from './NativeInputStyle'
const NativeInput = ({
  title,
  onChangeText,
  placeholder,
  inputContainerStyle,
  inputStyle,
  value,
  keyboardType,
  autoFocus,
  ref,
  blurOnSubmit,
  dataDetectorTypes,
  editable,
  enterKeyHint,
  focusable,
  keyboardAppearance,
  maxLength,
  multiline,
  onBlur,
  onEndEditing,
  onFocus,
  onSubmitEditing,
  returnKeyType,
  secureTextEntry,
  textAlignVertical,
  errorText,
  leftComponent,
  rightComponent,
  autoCapitalize,
  isLeftIcon = true,
}) => {
  const {colors} = useTheme();
   
  

  return (
    <View>
      {title && (
          <Text type={'caption'} style={styles.inputTitle}>
            {title}
          </Text>
        )}
      <View
        style={[
          styles.inputContainer,
          inputContainerStyle,
          errorText && {borderColor: Theme.colors.error},
        ]}>
        {leftComponent && <View style={styles.leftIcon}>{leftComponent}</View>}
        
        <TextInput
          style={[styles.input, inputStyle]}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Theme.colors.lightblack}
          value={value}
          selectionColor={Theme.colors.secondary}
          keyboardType={keyboardType}
          autoFocus={autoFocus}
          ref={ref}
          autoCapitalize={autoCapitalize}
          blurOnSubmit={blurOnSubmit}
          dataDetectorTypes={dataDetectorTypes}
          editable={editable}
          enterKeyHint={enterKeyHint}
          focusable={focusable}
          keyboardAppearance={keyboardAppearance}
          maxLength={maxLength || 5000}
          multiline={multiline}
          onBlur={onBlur}
          onEndEditing={onEndEditing}
          onFocus={onFocus}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={returnKeyType}
          secureTextEntry={secureTextEntry}
          textAlignVertical={textAlignVertical}
        />
        {rightComponent && <View style={styles.rightIcon}>{rightComponent}</View>}
      </View>
      <Text style={styles.errorText}>{errorText}</Text>
    </View>
  );
};



export default NativeInput;
