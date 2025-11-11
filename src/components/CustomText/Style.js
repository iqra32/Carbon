import {StyleSheet} from 'react-native';

import {Responsive, Theme} from '../../libs';

const {AppFonts} = Responsive;
const {
  typography: {heading, body},
} = Theme;
const getStyles = colors =>
  StyleSheet.create({
    textStyle: {
      fontSize: AppFonts.t1,
      color: colors.heading,
      fontFamily: heading.regular,
    },

    mainHeadingStyle: {
      fontSize: AppFonts.h1,
      color: colors.heading,
      fontFamily: Theme.fontFamily.OutfitExtraBold,
    },
    headingStyle: {
      fontSize: AppFonts.h2,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    subHeadingStyle: {
      fontSize: AppFonts.h3,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    titleStyle: {
      fontSize: AppFonts.h4,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    subTitleStyle: {
      fontSize: AppFonts.h5,
      color: colors.heading,
      fontFamily: Theme.fontFamily.OutfitRegular,
    },

    normalTxt: {
      fontSize: AppFonts.t1,
      color: colors.heading,
      fontFamily: Theme.fontFamily.OutfitRegular,
    },

    captionStyle: {
      fontSize: AppFonts.t2,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    errorStyle: {
      fontSize: AppFonts.t3,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    labelStyle: {
      fontSize: AppFonts.t2,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    buttonStyle: {
      fontSize: AppFonts.h5,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    linkStyle: {
      fontSize: AppFonts.t1,
      color: colors.heading,
      fontFamily: heading.bold,
    },

    overLineStyle: {
      fontSize: AppFonts.t1,
      color: colors.heading,
    },
  });

export default getStyles;
