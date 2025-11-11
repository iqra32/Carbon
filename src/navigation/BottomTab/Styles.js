import { Platform, StyleSheet } from 'react-native';
import { Responsive, Theme } from '../../libs';
import { moderateScale, scale } from 'react-native-size-matters';

const { AppFonts, getWidth, getHeight, sizeMatter } = Responsive;
const { borders } = Theme
const getStyles = (colors) =>
    StyleSheet.create({
        containerWrap: {
            flex: 1,
            
        },

        bgWrapper: {
            backgroundColor: Theme.colors.white,
            // borderColor: colors.borderFamily,
            // borderWidth: borders.width,
            flex: 1,
           
            width:'100%'
            
           
        },

        tabBarStyle: {
            
            borderColor: colors.borderFamily,
            paddingBottom: getWidth(1),
            width: '100%',
            paddingHorizontal: getWidth(2),
            // borderColor: Theme.colors.white,
        },

        iconWrap: {
            justifyContent: 'center',
            alignItems: 'center',
            top: getHeight(0.8),
        },

        centerIconWrap: {
            backgroundColor:'#2C2C2E',

            height: getWidth(15),
            width: getWidth(15),
            borderRadius: getWidth(7.5),
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
            bottom: 20,
            // top: 0,
        },

        centerIconStyle: {
            width: getWidth(8),
            height: getWidth(8),
            resizeMode: 'contain',
        },

        iconStyle: {
            width: getWidth(6),
            height: getWidth(6),
            resizeMode: 'contain',
        },

        iconTxt: {
            fontSize: moderateScale(11),
        },

        bottomSelectedTabIndicator: {
            // height: getHeight(5),
            // width: getWidth(10),
            // borderRadius: borders.extremeRadius,
            marginTop: scale(7),
            // backgroundColor: Theme.colors.primary
        },

        bottomUnselectedTabIndicator: {
            // height: scale(5),
            // width: scale(10),
            // borderRadius: borders.extremeRadius,
            marginTop: scale(7),
            // backgroundColor: 'transparent'
        },
        icon:{
            width:scale(25),
            height:scale(25)
        }

    });

export default getStyles;
