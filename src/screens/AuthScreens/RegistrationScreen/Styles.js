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
          marginTop:getHeight(2)

  },
   subtitel:{
          color: Theme.colors.lightblack,
          marginTop:scale(3)

  },
  forgetpassword:{
    textAlign:'right',
    color: Theme.colors.lightblack,

  },
  button:{
    marginTop:getHeight(10)
  },
 txt:{
  textAlign:'center',
  marginTop:getHeight(2),
  color:Theme.colors.black
 },
 signuptxt:{
  color:Theme.colors.secondary
 },
  directiononly: {
      flexDirection: 'row',
    //   justifyContent: 'center',
      width: scale(280),
      marginTop: verticalScale(6),

    },
    viewForCheck: {
      width: scale(20),
      height: scale(20),
      borderRadius: Theme.borders.fullRadius,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth:1,
      borderColor:Theme.colors.secondary,

    },
    backbox:{
        width: scale(20),
      height: scale(20),
      borderRadius: Theme.borders.fullRadius,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth:1,
      borderColor:Theme.colors.secondary,  
      backgroundColor:Theme.colors.secondary, 
    },
    accept:{
marginLeft:scale(10),
color:Theme.colors.black
    },
    textunderline2:{
        color:Theme.colors.secondary
    }

  });

export default styles;
