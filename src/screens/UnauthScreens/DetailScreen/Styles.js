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
  header: {
    fontSize: AppFonts.t1,
    fontWeight: 'bold',
    marginBottom: 8,
    color: Theme.colors.black,
  },
  subHeader: {
    fontSize: AppFonts.t1,
    fontWeight: '700',
    marginBottom: 8,
    color: Theme.colors.black,
  },
  FlatListContainer: {
    paddingBottom: getHeight(20),
  },
});
export default styles;
