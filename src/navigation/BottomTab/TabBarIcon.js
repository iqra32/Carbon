import React from 'react';
import { Image, View } from 'react-native';
import getStyles from './Styles';
import { useTheme } from '@react-navigation/native';
import { images } from '../../assets/images';

const getIcon = (routeName) => {
  switch (routeName) {
    case 'Home':
      return images.Home;
    case 'Trackcarbon':
      return images.TrackCarbon;
    case 'Add New':
      return images.Addicon;
    case 'AIengine':
      return images.AIengine;
    case 'Profile':
      return images.Profile;
    default:
      return null;
  }
};

const TabBarIcon = ({ route, focused }) => {
  const icon = getIcon(route.name);
  const { colors } = useTheme();
  const styles = getStyles(colors);

  if (route.name === 'Add New') {
    return (
      <View style={styles.centerIconWrap}>
        <Image
          source={icon}
          style={styles.icon}
          resizeMode="contain"
        />
      </View>
    );
  }

  return (
    <View style={styles.iconWrap}>
      <Image
        source={icon}
        style={[
          styles.icon,
          { tintColor: focused ? '#C0E863' : '#636363' }, // 👈 active/inactive color
        ]}
        resizeMode="contain"
      />
    </View>
  );
};

export default TabBarIcon;

