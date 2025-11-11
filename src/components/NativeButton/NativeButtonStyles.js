import {StyleSheet} from 'react-native';

import {Theme, Responsive} from '../../libs';
import { scale } from 'react-native-size-matters';

const {AppFonts, getHeight} = Responsive;
const styles = StyleSheet.create({
  button: {
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    width: '100%',
    height: scale(56),
    justifyContent: 'center',
    borderRadius: scale(50),
    // flexDirection: 'row',
  },
  buttonText: {
    color: Theme.colors.black,
    // fontSize: AppFonts.h5,
    fontFamily:Theme.fontFamily.OutfitMedium
  },
});

export default styles;
