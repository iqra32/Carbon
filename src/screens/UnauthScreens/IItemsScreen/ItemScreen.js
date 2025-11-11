import {View, Text} from 'react-native';
import React from 'react';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {NativeButton, NativeInput, SafeFlexView} from '../../../components';
import styles from './Styles';
import {Formik} from 'formik';
import {AppIcons, Responsive, Theme} from '../../../libs';
const {getHeight, getWidth} = Responsive;

const ItemScreen = ({navigation}) => {
  const HandleNext = () => {
    navigation.navigate('Details');
  };
  return (
    <SafeFlexView>
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1}}
        extraScrollHeight={0}
        extraHeight={150}>
        <View style={styles.mainView}>
          <View style={styles.mainContainer}>
            <Text style={styles.txtInputUperTxt}>Body Color</Text>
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
              placeholder="Enter Body Color "
              keyboardType="default"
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
            <Text style={styles.txtInputUperTxt}>Artwork Technique</Text>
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
              placeholder="Enter Artwork Technique"
              keyboardType="default"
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
            <Text style={styles.txtInputUperTxt}>No of pcs</Text>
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
              placeholder="Enter Number of pcs "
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
            <Text style={styles.txtInputUperTxt}>Front Rate</Text>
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
              placeholder="Enter Front Rate "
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
            <Text style={styles.txtInputUperTxt}>Back Rate</Text>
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
              placeholder="Enter Number back Rate "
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
            <View style={styles.imgView}>
              <View style={styles.leftimg}>
                <Text style={styles.txt}>Front</Text>
                <AppIcons.upload
                  size={getWidth(Platform.OS == 'ios' ? 6.6 : 15)}
                  color={Theme.colors.primary}
                  disabled={true}
                />
              </View>
              <View style={styles.rightimg}>
                <Text style={styles.txt}>Back</Text>
                <AppIcons.upload
                  size={getWidth(Platform.OS == 'ios' ? 6.6 : 15)}
                  color={Theme.colors.primary}
                  disabled={true}
                />
              </View>
            </View>
            <NativeButton
              title="Add More"
              containerStyle={styles.container}
              // onPress={HandleNext}
            />
            <NativeButton
              title="Submit"
              containerStyle={styles.container1}
              onPress={HandleNext}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeFlexView>
  );
};

export default ItemScreen;
