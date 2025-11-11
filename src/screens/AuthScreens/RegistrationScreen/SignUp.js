import React, { useState, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import SafeAreaWrap from '../../../components/SafeAreaWrap/SafeAreaWrap';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Text from '../../../components/CustomText/Text';
import { Formik } from 'formik'; 
import {loginInitialValues} from '../../../utils/Dummydata/inputFormInitialValues';
import loginSchema from '../../../utils/Dummydata/validationSchema'
import {getInputFieldSignup} from '../../../utils/Dummydata/inputFormFields';
import NativeInput from '../../../components/NativeInput/NativeInput'
import styles from './Styles';
import NativeButton from '../../../components/NativeButton/NativeButton'
import { AppIcons, Responsive, Theme } from '../../../libs';
  const {AppFonts} = Responsive;

export default function SignUp({navigation}) {

    const [passwordVisible, setPasswordVisible] = useState(true);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true);
  const [check, setCheck] = useState(false);

  const InputFields = useMemo(() => getInputFieldSignup({
    passwordVisible,
    setPasswordVisible,
    confirmPasswordVisible,
    setConfirmPasswordVisible,
  }), [passwordVisible, confirmPasswordVisible])
  
  const HandleLogin = () => {
    navigation.navigate('LoginScreen');
  }
  return (
    <SafeAreaWrap>
      <View style={styles.container}>
        <KeyboardAwareScrollView>
          <View style={styles.subContainer}>
            <Text type={'heading'} style={styles.otherOption}>
                Sign up
 </Text>
            <Text type={'caption'} style={styles.subtitel}>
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
                          leftComponent={field.leftComponent}
                          rightComponent={field.rightComponent}
                          errorText={
                            touched[field.name] && errors[field.name]
                              ? errors[field.name]
                              : null
                          }
                        />
                      ))}
        <View style={styles.directiononly}>
                    <TouchableOpacity
                      style={styles.viewForCheck}
                      onPress={() => setCheck(!check)}

                      >
                      {check && (
                        <View style={styles.backbox}>
                        <AppIcons.check
                          size={AppFonts.t1}
                          color={Theme.colors.white}
                          disabled
                        />
                        </View>
                      )}
                    </TouchableOpacity>

                    <Text type='normal' style={styles.accept}>
                        I accept the   
                      <Text
                        style={styles.textunderline2}
                       type='normal'
                        >
                            {' '}terms
                      </Text>
                         {' '} and {' '}
                          <Text 
                            style={styles.textunderline2}
                       type='normal'
                          >
                               privacy policy
                          </Text>
                       
                    </Text>
                  </View>                 
                     </View>
                   
                  </View>
                  <View style={styles.button}>
                   <NativeButton
                    title={'Register'}
                    />

                    </View>
                    <Text type='normal' style={styles.txt}>Already have an account?
                      <TouchableOpacity onPress={HandleLogin} activeOpacity={0.7}>
                        <Text style={styles.signuptxt}>Log in</Text>
                      </TouchableOpacity>
                    </Text>
                </>
              )}
            </Formik>
          </View>
        </KeyboardAwareScrollView>
      </View>
    </SafeAreaWrap>
  );
}
