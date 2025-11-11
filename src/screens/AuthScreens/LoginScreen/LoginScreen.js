import React, { useState, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import SafeAreaWrap from '../../../components/SafeAreaWrap/SafeAreaWrap';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Text from '../../../components/CustomText/Text';
import { Formik } from 'formik'; 
import {loginInitialValues} from '../../../utils/Dummydata/inputFormInitialValues';
import loginSchema from '../../../utils/Dummydata/validationSchema'
import {getInputFieldLogin} from '../../../utils/Dummydata/inputFormFields';
import NativeInput from '../../../components/NativeInput/NativeInput'
import styles from './Style';
import NativeButton from '../../../components/NativeButton/NativeButton'
export default function LoginScreen({navigation}) {
  
    const [passwordVisible, setPasswordVisible] = useState(false);

  const InputFields = useMemo(() => getInputFieldLogin({
    passwordVisible,
    setPasswordVisible,
  }), [passwordVisible])
const HandleLogin =()=>{
      navigation.navigate('SignUp');
}
const HandleForgotPassword =()=>{
      navigation.navigate('ForgotPassword');
}
  return (
    <SafeAreaWrap>
      <View style={styles.container}>
        <KeyboardAwareScrollView>
          <View style={styles.subContainer}>
            <Text type={'subHeading'} style={styles.otherOption}>
                Log In           
             </Text>
            <Text type={'normal'} style={styles.subtitel}>
              Please Enter your details to continue
            </Text>

            <Formik
              initialValues={loginInitialValues}
              validationSchema={loginSchema}
              >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
                
              }) => (
                <>
                  <View style={styles.subContainer}>
                    <View>
                      {InputFields.map((field, index) => (
                        <NativeInput
                          key={field.name || index}
                          placeholder={field?.placeholder}
                          title={field?.placeholder}
                          value={values[field.name]}
                          onChangeText={handleChange(field.name)}
                          onBlur={handleBlur(field.name)}
                          keyboardType={field.keyboardType || 'default'}
                          autoCapitalize={field.autoCapitalize || 'default'}
                          secureTextEntry={field.secureTextEntry || false}
                          rightComponent={field.rightComponent}
                          errorText={
                            touched[field.name] && errors[field.name]
                              ? errors[field.name]
                              : null
                          }
                        />
                      ))}
                      <TouchableOpacity activeOpacity={0.7}
                      onPress={HandleForgotPassword}
                      >
                      <Text type={'caption'} style={styles.forgetpassword}>Forgot password? </Text>
                      </TouchableOpacity>
                    </View>
                   
                  </View>
                  <View style={styles.button}>
                   <NativeButton
                    title={'Log In'}
                    />

                    </View>
                      <View style={styles.row}>
            <Text type='normal' style={styles.txt}>
If you have no  account?          
  </Text>
            <TouchableOpacity
              onPress={HandleLogin}
              activeOpacity={0.7}>
              <Text type='normal' style={styles.signuptxt}>
Sign Up
              </Text>
            </TouchableOpacity>
          </View>
                   
                </>
              )}
            </Formik>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </SafeAreaWrap>
  );
}
