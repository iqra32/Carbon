import {StyleSheet} from 'react-native';

import {Responsive, Theme} from '../../../libs';
import { scale, verticalScale } from 'react-native-size-matters';

const {AppFonts, getWidth, getHeight} = Responsive;
const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: getWidth(5),
      backgroundColor: Theme.colors.background,
      paddingTop:getHeight(5)
    },
  subContainer:{
          marginTop: getWidth(10),

  },
  otherOption:{
          color: Theme.colors.black,

  },
   subtitel:{
          color: Theme.colors.lightblack,
          fontFamily:Theme.fontFamily.OutfitRegular,
          marginTop:scale(5)

  },
  forgetpassword:{
    textAlign:'right',
    color: Theme.colors.lightblack,

  },
  button:{
    marginTop:getHeight(30)
  },
 txt:{
  textAlign:'center',
  marginTop:getHeight(2),
  color:Theme.colors.lightblack
 },
 signuptxt:{
  color:Theme.colors.secondary,
marginTop:getHeight(2) ,
marginLeft:getWidth(3) 
 },
 row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: getWidth(84),

  },

  });

export default styles;
