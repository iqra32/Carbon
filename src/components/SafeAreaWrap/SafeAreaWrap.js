import React from 'react';
import { ImageBackground, View } from 'react-native';

import { useTheme } from '@react-navigation/native';

import getStyles from './Style';
import SafeFlexView from '../SafeFlexView/SafeFlexView';
import CustomStatusBar from '../StatusBar/CustomStatusBar';


const SafeAreaWrap = ({
    children,
    isTop = false,
    isBottom = false,
    backgroundColor,
}) => {
    const { colors } = useTheme();
    const styles = getStyles(colors);

    return (
        <View
            style={[
                styles.container,
            ]}
        >
            <SafeFlexView isTop={isTop} isBottom={isBottom}>
                {children}
            </SafeFlexView>
            <CustomStatusBar />
        </View>
    );
};

export default SafeAreaWrap;
