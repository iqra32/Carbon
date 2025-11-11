import {View, Text, StyleSheet, Image} from 'react-native';
import React from 'react';
import {Responsive, Theme} from '../../libs';
const {getHeight, getWidth, AppFonts} = Responsive;

const AllitemsRenders = ({item}) => {
  console.log('itemsss', item);
  return (
    <View style={styles.detailContainer}>
      <View style={styles.txtRow}>
        <Text style={styles.text}>Body Color:</Text>
        <Text style={styles.label}>{item.BodyColor}</Text>
      </View>
      <View style={styles.txtRow}>
        <Text style={styles.text}>Artwork Technique:</Text>
        <Text style={styles.label}>{item.Technique}</Text>
      </View>
      <View style={styles.txtRow}>
        <Text style={styles.text}>Number of Pieces:</Text>
        <Text style={styles.label}>{item.NumberOfPcs}</Text>
      </View>
      <View style={styles.imgRow}>
        <Image source={{uri: item.frontimg}} style={styles.image} />
        <Image source={{uri: item.backimg}} style={styles.image} />
      </View>
      <View style={styles.txtRow}>
        <Text style={styles.text}>Front Rank</Text>
        <Text style={styles.label}>7*1.2cm</Text>
      </View>
      <View style={styles.txtRow}>
        <Text style={styles.text}>Back Rank</Text>
        <Text style={styles.label}>7*1.2cm</Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subHeader: {
    fontSize: 16,
    marginBottom: 16,
  },
  list: {
    paddingVertical: 8,
  },
  detailContainer: {
    width: getWidth(84),
    padding: getWidth(5),
    borderColor: Theme.colors.primary,
    borderWidth: 1,
    margin: getHeight(1),
  },
  text: {
    fontWeight: 'bold',
    fontSize: AppFonts.h5,
    color: Theme.colors.black,
    marginLeft: getWidth(1),
    // marginTop: getHeight(2),
    textAlign: 'left',
  },
  txtRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: getWidth(2),
    alignItems: 'center',
  },
  label: {
    fontWeight: '500',
    fontSize: AppFonts.h5,
    color: Theme.colors.black,
  },
  image: {
    width: getWidth(35),
    height: getHeight(20),
    resizeMode: 'contain',
    marginVertical: 8,
  },
  imgRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: getHeight(1),
  },
});

export default AllitemsRenders;
