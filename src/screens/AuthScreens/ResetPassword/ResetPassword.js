import React, { useState, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import SafeAreaWrap from '../../../components/SafeAreaWrap/SafeAreaWrap';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Text from '../../../components/CustomText/Text';
import { Formik } from 'formik'; 
import {loginInitialValue} from '../../../utils/Dummydata/inputFormInitialValues';
import loginSchema from '../../../utils/Dummydata/validationSchema'
import {getInputFieldResetPassword} from '../../../utils/Dummydata/inputFormFields';
import NativeInput from '../../../components/NativeInput/NativeInput'
import styles from './Styles';
import NativeButton from '../../../components/NativeButton/NativeButton'
export default function ResetPassword({navigation}) {
    const [passwordVisible, setPasswordVisible] = useState(true);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(true);

  const InputFields = useMemo(() => getInputFieldResetPassword({
    passwordVisible,
    setPasswordVisible,
    confirmPasswordVisible,
    setConfirmPasswordVisible,
  }), [passwordVisible, confirmPasswordVisible])

const PasswordConfirmed =()=>{
      navigation.navigate('PasswordConfirmedScreen');
}
  return (
    <SafeAreaWrap>
      <View style={styles.container}>
        <KeyboardAwareScrollView>
          <View style={styles.subContainer}>
            <Text type={'subHeading'} style={styles.otherOption}>
                Reset password
 </Text>
            <Text type={'normal'} style={styles.subtitel}>
Please type something you’ll remember           
 </Text>

            <Formik
              initialValues={loginInitialValue}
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
                          secureTextEntry={field.secureTextEntry}
                          rightComponent={field.rightComponent}
                          errorText={
                            touched[field.name] && errors[field.name]
                              ? errors[field.name]
                              : null
                          }
                        />
                      ))}
                     
                    </View>
                   
                  </View>
                  <View style={styles.button}>
                   <NativeButton
                    title={'Continue'}
                    onPress={PasswordConfirmed}
                    />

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
