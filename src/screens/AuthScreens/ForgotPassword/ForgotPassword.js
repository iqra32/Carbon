import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import SafeAreaWrap from '../../../components/SafeAreaWrap/SafeAreaWrap';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Text from '../../../components/CustomText/Text';
import { Formik } from 'formik'; 
import {loginInitialValues} from '../../../utils/Dummydata/inputFormInitialValues';
import loginSchema from '../../../utils/Dummydata/validationSchema'
import {getInputForgotPassword} from '../../../utils/Dummydata/inputFormFields';
import NativeInput from '../../../components/NativeInput/NativeInput'
import styles from './Styles';
import NativeButton from '../../../components/NativeButton/NativeButton'
export default function ForgotPassword({navigation}) {
  

  const InputFields = getInputForgotPassword()
const HandleNext =()=>{
      navigation.navigate('ResetPassword');
}
  return (
    <SafeAreaWrap>
      <View style={styles.container}>
        <KeyboardAwareScrollView>
          <View style={styles.subContainer}>
            <Text type={'subHeading'} style={styles.otherOption}>
Forgot password?
 </Text>
            <Text type={'normal'} style={styles.subtitel}>
Don’t worry! It happens. Please enter the number associated with your account</Text>

          
                  <View style={styles.subContainer}>
                    <View>
                      {InputFields.map((field, index) => (
                        <NativeInput
                          key={index}
                          placeholder={field?.placeholder}
                          title={field?.title}
                          
                          value={field.name}
                       
                          keyboardType={field.keyboardType || 'default'}
                          autoCapitalize={field.autoCapitalize || 'default'}
                         
                        />
                      ))}
                    </View>
                   
                  </View>
                  <View style={styles.button}>
                   <NativeButton
                    title={'Reset Password'}
                    onPress={HandleNext}
                    />

                    </View>
          
          </View>
        </KeyboardAwareScrollView>
      </View>
    </SafeAreaWrap>
  );
}
