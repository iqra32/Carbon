import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {SafeFlexView} from '../../../components';
import styles from './Styles';
import {AllColorsData} from '../../../utils/Dummydata/Allcolorsdata';
import AllitemsRenders from '../../../components/ListRenderers/AllitemsRenders';
import {Responsive} from '../../../libs';
const {getHeight, getWidth} = Responsive;

const Details = () => {
  const data = AllColorsData[0];
  console.log('first', data);

  const RenderItem = ({item}) => {
    return <AllitemsRenders item={item} />;
  };
  return (
    <SafeFlexView>
      <View style={styles.mainView}>
        <View style={styles.mainContainer}>
          <Text style={styles.header}>PO Number: {data.POnumber}</Text>
          <Text style={styles.subHeader}>
            SKU: {data.skuNumber} Article Name: {data.ArticleName} Article:{' '}
            {data.Article}
          </Text>
          <FlatList
            key={'_'}
            data={data?.details}
            keyboardShouldPersistTaps="handled"
            keyExtractor={item => '_' + item.id}
            renderItem={RenderItem}
            // scrollEnabled={false}
            contentContainerStyle={styles.FlatListContainer}
          />
        </View>
      </View>
    </SafeFlexView>
  );
};

export default Details;
