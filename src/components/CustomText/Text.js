import React from "react";
import { Text as CustomText } from 'react-native';

import { useTheme } from '@react-navigation/native';

import getStyles from './Style';

export default Text = ({ type = "normal", style, children, ...props }) => {
    const { colors } = useTheme();
    const styles = getStyles(colors);

    const textStyles = [
        styles.textStyle, //14
        type === "mainHeading" && styles.mainHeadingStyle, //24
        type === "heading" && styles.headingStyle, //22
        type === "subHeading" && styles.subHeadingStyle, //20
        type === "title" && styles.titleStyle, //18
        type === "subTitle" && styles.subTitleStyle, //16
        type === "normal" && styles.normalTxt, //14
        type === "caption" && styles.captionStyle, //12
        type === "error" && styles.errorStyle, //10
        type === "label" && styles.labelStyle, //12
        type === "button" && styles.buttonStyle, //16
        type === "link" && styles.linkStyle, //14
        type === "overline" && styles.overLineStyle, //14
        style, 
    ];

    return (
        <CustomText style={textStyles} {...props} allowFontScaling={false}>
            {children}
        </CustomText>
    );
};

