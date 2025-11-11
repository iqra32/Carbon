import { StyleSheet } from 'react-native';
import { Theme } from '../../libs';

const getStyles = (colors) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
        },

        contentContainerStyle: {
            flexGrow: 1,
            justifyContent: 'center'
        }
    });

export default getStyles;
