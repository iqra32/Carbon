import {StyleSheet} from 'react-native';
import {Responsive, Theme} from '../../../libs';

const {AppFonts, getWidth, getHeight} = Responsive;
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    backgroundColor: Theme.colors.white,
  },
  mainContainer: {
    marginHorizontal: getWidth(5),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: getHeight(10),
  },
  txtInputUperTxt: {
    fontWeight: '400',
    fontSize: AppFonts.h5,
    color: Theme.colors.black,
    alignSelf: 'flex-start',
    marginLeft: getWidth(1),
    marginTop: getHeight(2),
  },
  inputStyle: {
    paddingHorizontal: getWidth(4),
    width: getWidth(69),
  },
  inputContainer: {
    borderColor: Theme.colors.border,
    marginTop: getHeight(1),
  },
  account: {
    fontWeight: '900',
    fontSize: AppFonts.h5,
    color: Theme.colors.black,
    alignSelf: 'center',
    textAlign: 'center',
    marginTop: getHeight(10),
    marginBottom: getHeight(1),
    // width: getWidth(90),s
  },
  directiononly: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: getHeight(1),
    alignSelf: 'flex-start',
  },
  viewForCheck: {
    borderWidth: 0.5,
    borderColor: Theme.colors.black,
    width: getWidth(5),
    borderRadius: Theme.borders.miniRadius,
    justifyContent: 'center',
    alignItems: 'center',
    height: getHeight(2.5),
  },
  doneImg: {
    height: getHeight(2),
    width: getWidth(4),
    resizeMode: 'contain',
  },
  rememberTxt: {
    color: Theme.colors.black,
    fontSize: AppFonts.t1,
    marginLeft: getWidth(2),
    fontWeight: '400',
  },
  viewForRound: {
    height: getHeight(3),
    width: getWidth(6),
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    borderRadius: Theme.borders.fullRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewForRoundGrey: {
    height: getHeight(3),
    width: getWidth(6),
    borderWidth: 2,
    borderColor: Theme.colors.Grey,
    borderRadius: Theme.borders.fullRadius,
    justifyContent: 'center',
    alignItems: 'center',
  },
  directionFor: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: getHeight(2),
  },
  middleView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: getHeight(1),
    marginHorizontal: getWidth(10),
  },
  container: {
    marginTop: getHeight(5),
  },
  container1: {
    marginTop: getHeight(2),
  },
  imgView: {
    width: getWidth(90),
    height: getHeight(30),
    borderColor: Theme.colors.primary,
    borderWidth: 1,
    marginTop: getHeight(1),
    flexDirection: 'row',
  },
  leftimg: {
    width: getWidth(45),
    borderRightColor: Theme.colors.primary,
    borderRightWidth: 1,
    alignItems: 'center',
  },
  rightimg: {
    width: getWidth(45),
    borderRightColor: Theme.colors.primary,
    borderRightWidth: 1,
    alignItems: 'center',
  },
  txt: {
    fontWeight: '700',
    textAlign: 'center',
    color: Theme.colors.black,
    marginTop: getHeight(1),
    marginBottom: getHeight(7),
  },
});

export default styles;
