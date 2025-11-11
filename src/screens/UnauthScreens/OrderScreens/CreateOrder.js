import {View, Text} from 'react-native';
import React from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {NativeButton, NativeInput, SafeFlexView} from '../../../components';
import styles from './Styles';
import {Formik} from 'formik';
import {AppIcons, Responsive, Theme} from '../../../libs';
import { useSelector } from 'react-redux';
const {getHeight, getWidth} = Responsive;

const CreateOrder = ({navigation}) => {
  const HandleNext = () => {
    navigation.navigate('ItemScreen');
  };
  const {userRoleSlice} = useSelector(state => state?.roleReducer);
console.log('userRoleSlice',userRoleSlice)
  return (
    <SafeFlexView>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}
        extraScrollHeight={0}
        extraHeight={150}>
        <View style={styles.mainContainer}>
          <Text style={styles.txtInputUperTxt}>SKU NO</Text>
          <NativeInput
            icon={
              <AppIcons.adduser
                size={getWidth(Platform.OS == 'ios' ? 6.6 : 6.3)}
                color={Theme.colors.red}
                disabled={true}
              />
            }
            inputStyle={styles.inputStyle}
            inputContainerStyle={styles.inputContainer}
            placeholder="Enter SKU  number"
            keyboardType="numeric"
            placeholderTextColor={Theme.colors.black}
            returnKeyType="next"
            //   value={props.values.Email.replace(/\s+/g, '').trim()}
            //   // onChangeText={props.handleChange('Email')}
            //   onChangeText={text => {
            //     // Remove spaces in real-time as the user types
            //     const sanitizedText = text.replace(/\s+/g, '').trim();
            //     props.setFieldValue('Email', sanitizedText);
            //   }}
          />
          <Text style={styles.txtInputUperTxt}>PO number</Text>
          <NativeInput
            icon={
              <AppIcons.adduser
                size={getWidth(Platform.OS == 'ios' ? 6.6 : 6.3)}
                color={Theme.colors.red}
                disabled={true}
              />
            }
            inputStyle={styles.inputStyle}
            inputContainerStyle={styles.inputContainer}
            placeholder="Enter PO number"
            keyboardType="numeric"
            placeholderTextColor={Theme.colors.black}
            returnKeyType="next"
            //   value={props.values.Email.replace(/\s+/g, '').trim()}
            //   // onChangeText={props.handleChange('Email')}
            //   onChangeText={text => {
            //     // Remove spaces in real-time as the user types
            //     const sanitizedText = text.replace(/\s+/g, '').trim();
            //     props.setFieldValue('Email', sanitizedText);
            //   }}
          />
          <Text style={styles.txtInputUperTxt}>Article Name</Text>
          <NativeInput
            icon={
              <AppIcons.adduser
                size={getWidth(Platform.OS == 'ios' ? 6.6 : 6.3)}
                color={Theme.colors.red}
                disabled={true}
              />
            }
            inputStyle={styles.inputStyle}
            inputContainerStyle={styles.inputContainer}
            placeholder="Enter Article Name "
            keyboardType="defult"
            placeholderTextColor={Theme.colors.black}
            returnKeyType="next"
            //   value={props.values.Email.replace(/\s+/g, '').trim()}
            //   // onChangeText={props.handleChange('Email')}
            //   onChangeText={text => {
            //     // Remove spaces in real-time as the user types
            //     const sanitizedText = text.replace(/\s+/g, '').trim();
            //     props.setFieldValue('Email', sanitizedText);
            //   }}
          />
          <Text style={styles.txtInputUperTxt}>Article</Text>
          <NativeInput
            icon={
              <AppIcons.adduser
                size={getWidth(Platform.OS == 'ios' ? 6.6 : 6.3)}
                color={Theme.colors.red}
                disabled={true}
              />
            }
            inputStyle={styles.inputStyle}
            inputContainerStyle={styles.inputContainer}
            placeholder="Enter Article"
            keyboardType="email-address"
            placeholderTextColor={Theme.colors.black}
            returnKeyType="next"
            //   value={props.values.Email.replace(/\s+/g, '').trim()}
            //   // onChangeText={props.handleChange('Email')}
            //   onChangeText={text => {
            //     // Remove spaces in real-time as the user types
            //     const sanitizedText = text.replace(/\s+/g, '').trim();
            //     props.setFieldValue('Email', sanitizedText);
            //   }}
          />
          <NativeButton
            title="Next"
            containerStyle={styles.container}
            onPress={HandleNext}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeFlexView>
  );
};

export default CreateOrder;
