import {Dimensions, StyleSheet} from 'react-native';
import {colors, fonts, STATIC_THEME} from '../../../../constants';

const {width, height} = Dimensions.get('window');
const theme = STATIC_THEME;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.primaryBackground,
  },
  pageView: {
    backgroundColor: theme.secondaryBackground,
  },
  topWrapper: {
    backgroundColor: theme.primaryBackground,
    height: height * 0.4,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 4,
  },
  semiCircle: {
    height: height * 0.1,
  },
  ovel: {
    width: '110%',
    marginLeft: '-5%',
    marginTop: '-6%',
    height: '100%',
  },
  bottomWrapper: {
    height: height * 0.3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  heading: {
    ...fonts.primaryBold_28,
    marginBottom: 20,
    textAlign: 'center',
    width: '80%',
    textTransform: 'uppercase',
    color: theme.textPrimary,
  },
  info_text: {
    ...fonts.primaryRegular_16,
    marginBottom: 20,
    width: '80%',
    textAlign: 'center',
    lineHeight: 20,
    color: theme.textPrimary,
  },
  dot_boll_wrapper: {
    flexDirection: 'row',
  },
  dot_boll: {
    height: 10,
    width: 10,
    backgroundColor: theme.dotIndicatorInactive,
    borderRadius: 20,
    marginHorizontal: 3,
  },
  selected_dot_boll: {
    height: 10,
    width: 20,
    backgroundColor: theme.dotIndicatorActive,
    borderRadius: 20,
    marginHorizontal: 3,
  },
  fotter: {},
  buttonWrapper: {
    height: height * 0.1,
    flexDirection: 'row',
  },
  button: {
    width: '46%',
    marginHorizontal: '2%',
  },
  skip_btn: {
    height: 50,
    backgroundColor: theme.buttonSecondary,
    borderRadius: 30,
  },
  skip_btn_text: {
    color: theme.buttonSecondaryText,
    ...fonts.primaryBold_16,
  },
  continue_btn: {
    height: 50,
    backgroundColor: theme.buttonPrimary,
    borderRadius: 30,
  },
  continue_btn_text: {
    color: theme.buttonPrimaryText,
    ...fonts.primaryBold_16,
  },
});

export default styles;
