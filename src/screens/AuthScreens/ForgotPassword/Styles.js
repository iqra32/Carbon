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
          marginTop: getWidth(20),

  },
  otherOption:{
          color: Theme.colors.black,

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



  });

export default styles;
