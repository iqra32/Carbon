
import {StyleSheet} from 'react-native';

import {Theme, Responsive} from '../../libs';
import { scale } from 'react-native-size-matters';

const {AppFonts, getWidth, getHeight} = Responsive;

const styles = StyleSheet.create({
  input: {
    flex: 1,
    color: Theme.colors.lightblack,
    height: getHeight(6),
    fontFamily:Theme.fontFamily.OutfitRegular
  },
  inputTitle:{
   color: Theme.colors.black,
   fontFamily:Theme.fontFamily.OutfitRegular,
   marginBottom: getHeight(1),
  },
  errorText: {
    color: Theme.colors.error,
    marginLeft: getWidth(5),
    marginTop: getHeight(0.1),
    fontSize: AppFonts.t3,
  },
 
  inputContainer: {
    borderRadius: scale(15),
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    width: getWidth(90),
    alignSelf: 'center',
    justifyContent:'space-between',
    paddingHorizontal: getWidth(5),
    height: getHeight(6.6),
    backgroundColor: Theme.colors.white,
  },
  rightIcon: {
    marginLeft: getWidth(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftIcon: {
    marginRight: getWidth(2),
    justifyContent: 'center',
    alignItems: 'center',
  },

});

export default styles;
