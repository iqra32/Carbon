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
          marginTop: getWidth(5),
          alignItems: 'center',
  },
  image: {
    width: getWidth(40),
    height: getHeight(30),
    // marginBottom: getHeight(5),
  },
  otherOption:{
          color: Theme.colors.black,
          textAlign:'center'

  },
   subtitel:{
          color: Theme.colors.lightblack,
          marginTop:scale(3),
                    textAlign:'center',
                    width:getWidth(80)


  },
  forgetpassword:{
    textAlign:'right',
    color: Theme.colors.lightblack,

  },
  button:{
    marginTop:getHeight(10),
    width: '100%',
    alignSelf: 'stretch',
  },
 

  });

export default styles;
