import React, { useState } from 'react';
import {  Image, View } from 'react-native';
import SafeAreaWrap from '../../../components/SafeAreaWrap/SafeAreaWrap';
import Text from '../../../components/CustomText/Text';

import styles from './Styles';
import { images } from '../../../assets/images'
import NativeButton from '../../../components/NativeButton/NativeButton'
export default function PasswordConfirmedScreen({navigation}) {
 

 

const HandleLogin =()=>{
      navigation.navigate('LoginScreen');
}
  return (
    <SafeAreaWrap>
      <View style={styles.container}>
          <View style={styles.subContainer}>
            {images?.successimage && (
              <Image source={images.successimage} style={styles.image} resizeMode="contain" />
            )}
            <Text type={'subHeading'} style={styles.otherOption}>
                Password changed
 </Text>
            <Text type={'normal'} style={styles.subtitel}>
Your password has been changed succesfully </Text>
 <View style={styles.button}>
                   <NativeButton
                    title={'Log In'}
                    onPress={HandleLogin}
                    />

                    </View>
           
          </View>
      </View>
    </SafeAreaWrap>
  );
}
