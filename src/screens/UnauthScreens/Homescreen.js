import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { moderateScale, scale } from 'react-native-size-matters';
import { AppIcons, Theme } from '../../libs';
import { images } from '../../assets/images';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning!</Text>
          <View style={styles.greetingrow}>
          <Text style={styles.userName}>Adam William </Text>
          <Image
          source={images.shakehand}
          style={styles.shakehand}
          />
          </View>
        </View>
        <TouchableOpacity style={styles.background}>
          <AppIcons.notifications size={scale(20)}/>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>Your carbon Footprint</Text>
          <View style={styles.box}>
          <View>
          <Text style={styles.carbonValue}>120 Kg</Text>
          <Text style={styles.lessText}>+14% 
            <Text style={styles.lessText1}> {' '}
           Less From Last Month
            </Text>
            </Text>
          </View>
   
          <View style={styles.progressCircle}>
          <Text style={styles.progressText}>70%</Text>
        </View>

</View>
<View style ={styles.box}>
          <TouchableOpacity style={styles.detailsBtn}>
            <Text style={styles.detailsText}>View Details</Text>
          </TouchableOpacity>
          <Text style={styles.Goal}>Goal Progress</Text>
        </View>
</View>

      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionBtn}>
                    <View style={styles.view}>

          <Image
          source={images.scan}
          style={styles.scan}
          />
          </View>
          <Text style={styles.text}> Scan Product</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <View style={styles.view}>
          <Image
          source={images.shop}
          style={styles.scan}
          />
          </View>
          <Text style={styles.text}>Marketplace</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Devices That Emit Carbon</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.deviceRow}>
        <View style={styles.deviceCard}>
          <Image
            source={images.pic1}
            style={styles.deviceImg}
          />
          <View style={styles.boximg}>
            <View style={styles.boxtext}>
          <Text style={styles.deviceName}>Gas Stoves</Text>
          <Text style={styles.deviceName}>35G CO₂</Text>
          </View>
           <View style={styles.rowbox}>
            <View style={styles.btnbox}>
<Text style={styles.btntext}>Respiratory</Text>
            </View>
            <View style={styles.btnbox}>
<Text style={styles.btntext}>asthma</Text>
            </View>
          </View>
          </View>
        </View>

        <View style={styles.deviceCard}>
          <Image
            source={images.pic1}
            style={styles.deviceImg}
          />
          <View style={styles.boximg}>
            <View style={styles.boxtext}>
          <Text style={styles.deviceName}>Gas Stoves</Text>
          <Text style={styles.deviceName}>35G CO₂</Text>
          </View>
          <View style={styles.rowbox}>
            <View style={styles.btnbox}>
<Text style={styles.btntext}>Respiratory</Text>
            </View>
            <View style={styles.btnbox}>
<Text style={styles.btntext}>asthma</Text>
            </View>
          </View>
          </View>
        </View>
      </View>

      <View style={[styles.box,{marginTop:scale(20)}]}>
        <TouchableOpacity style={styles.bottombox}>
          <View style={styles.flag}>
            <Image source={images.flag} style={styles.flagimage}/>
          </View>
          <Text style={styles.selgel}>Set goal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottombox}>
           <View style={styles.flag}>
            <Image source={images.Report} style={styles.flagimage}/>

          </View>
                                <Text style={styles.selgel}>Report</Text>

        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#F4F4F4', 
    paddingHorizontal:scale(15),
    },
  header: { 
    flexDirection: 'row',
     justifyContent: 'space-between', 
     alignItems: 'center' ,
     marginTop:scale(10)
    },
  greeting: { 
    fontSize: moderateScale(14),
     color: '#616161' 
    },
  userName: { 
    fontSize: moderateScale(18), 
    fontWeight: '500',
    color:'#2C2C2E',
   },
   shakehand:{
width:scale(16),
height:scale(16)
   },
   text:{
fontSize: moderateScale(16), 
    fontWeight: '500',
    color:'#2C2C2E',
    marginLeft:scale(5)
   },
   rowbox:{
flexDirection:'row',
alignItems:'center',
justifyContent:'flex-start',
marginTop:scale(4)
   },
   background:{
backgroundColor:Theme.colors.white,
width:scale(37),
height:scale(37),
borderRadius:scale(20),
alignItems:'center',
justifyContent:'center'
   },

  card: {
    backgroundColor: 'black',
    borderRadius: scale(12),
    padding: scale(15),
    flexDirection: 'row',
    marginTop: scale(15),
    alignItems: 'center',
  },
  cardTitle: {
     fontSize: moderateScale(15),
      color: 'white',
      fontWeight:'500',
   },
   Goal:{
 fontSize: moderateScale(13),
      color: 'white',
      fontWeight:'500',
      marginTop:scale(-20)

   },
   btntext:{
      
 fontSize: moderateScale(8),
      color: '#2C2C2E',
      fontWeight:'300', 
   },
   box:{
flexDirection:'row',
justifyContent:'space-between',
alignItems:'center',

   },
   view:{
width:scale(36),
height:scale(36),
alignItems:'center',
justifyContent:'center',
borderRadius:scale(30),
backgroundColor:'#F4F4F4'
   },
  carbonValue: { fontSize: moderateScale(34),
     fontWeight: '700',
      marginVertical:scale( 5 ),
      color:'#C0E863'},
  lessText: { fontSize: moderateScale(14), color:'#C0E863', },
  lessText1:{
fontSize:moderateScale(12),
color:'white',
marginLeft:scale(2)
  },
  detailsBtn: {
     backgroundColor: '#C0E863',
     padding: scale(8),
      borderRadius: scale(30),
       marginTop: scale(10),
       width:scale(150),
       alignItems:'center',
       justifyContent:'center',
       height:scale(50),
       },
  detailsText: { 
    color: 'black',
    fontSize:moderateScale(16),
    fontWeight:'500' 
  },

  progressCircle: {
    width: scale(90),
    height: scale(90),
    borderRadius: scale(45),
    borderWidth: 8,
    borderColor: '#C0E863',
    justifyContent: 'center',
    alignItems: 'center',
  },
  boximg:{
position:'absolute',
borderRadius:scale(15),
bottom:0,
backgroundColor:'white',
width: scale(150),
     height: scale(60),
    
  },
  progressText: { fontSize: moderateScale(18), fontWeight: '400', color:'white'},

  actionsRow: { flexDirection: 'row', 
    justifyContent: 'space-between',
     marginTop: 20 },
     actionsRow1:{

     },
  actionBtn: {
    flex: 1,
    backgroundColor:'white',
    marginHorizontal: scale(5),
    borderRadius: 12,
    alignItems: 'center',
    flexDirection:'row',
    borderWidth:1,
    borderColor:'#E3E3E3',
    height:scale(62),
  },
scan:{
height:scale(24),
width:scale(24),
resizeMode:'contain'
},
  sectionHeader: {
     flexDirection: 'row',
     justifyContent: 'space-between',
      marginTop: 25
     },
  sectionTitle: { 
    fontSize: moderateScale(16), 
    fontWeight: '500',
    color:'#2C2C2E'
   },
  viewAll: { fontSize: moderateScale(14), color: '#2C2C2E' },

  deviceRow: {
     flexDirection: 'row', 
    marginTop: 15
   },
  deviceCard: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    alignItems: 'center',

  },
  boxtext:{
marginHorizontal:scale(10),
flexDirection:'row',
justifyContent:'space-between',
alignItems:'center',
  },
  deviceImg: { 
    width: scale(150),
     height: scale(150),
     borderRadius:scale(20)
    },
  deviceName: { fontWeight: '400',fontSize:moderateScale(12),color:'#000000' ,marginTop:scale(10)},
  deviceInfo: { fontSize: 12, color: '#666' },

  bottomBtn: {
    flex: 1,
    backgroundColor: '#d9f7d9',
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnbox:{
    paddingHorizontal:scale(8),
    paddingVertical:scale(4),
    backgroundColor:'#D6F3A1',
    borderColor:'#C0E863',
    borderWidth:1,
    borderRadius:scale(8),
    marginHorizontal:scale(5)
  },
  bottombox:{
    height:scale(115),
    width:scale(150),
    borderRadius:scale(10),
    backgroundColor:'#D6F3A1',
    borderWidth:1,
    borderColor:'#C0E863',
    alignItems:'center',
    justifyContent:'center',
    marginBottom:scale(40)
  },
  flag:{
    width:scale(40),
    height:scale(40),
    borderRadius:scale(20),
    backgroundColor:'#F4F4F496',
    alignItems:'center',
    justifyContent:'center'

  },
  flagimage:{
    width:scale(24),
        height:scale(24),

  },
  selgel:{
    fontSize:moderateScale(18),
    fontWeight:"500",
    color:'#212124',
    marginTop:scale(8)
  },
  greetingrow:{
    flexDirection:'row',
    justifyContent:'flex-start',
    alignItems:'center'
  }
});

export default HomeScreen;
