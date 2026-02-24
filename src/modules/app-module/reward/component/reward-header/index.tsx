import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  View,
  Pressable,
  StatusBar,
} from 'react-native';
import {getStyles} from './styles';
import {HeaderProps} from './types';
import {useNavigation} from '@react-navigation/native';
import Images from '../../../../../assets';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const RewardHeader: React.FC<HeaderProps> = ({
  title,
  isWhite,
  onBack,
  iscart,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const navigation = useNavigation();
  const goBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const goToCart = () => {
    navigation.navigate('Cart');
  };
  return (
    <>
      <View>
        <StatusBar
          backgroundColor={isWhite ? theme.white : theme.primaryBackground}
          barStyle={isWhite ? 'dark-content' : 'light-content'}
        />
        <View
          style={
            isWhite
              ? styles.back_button_white_wrapper
              : styles.back_button_wrapper
          }>
          <Pressable style={styles.button} onPress={goBack}>
            {isWhite ? (
              <Images.Svg.BackIconBlack color={theme.textPrimary} />
            ) : (
              <Images.Svg.BackIconWhite color={theme.textSecondary} />
            )}
          </Pressable>
          <Text style={isWhite ? styles.text_black : styles.text_white}>
            {title}
          </Text>
          {iscart && (
            <TouchableOpacity style={styles.cartWrapper} onPress={goToCart}>
              <Images.Svg.Cart width={25} height={25} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </>
  );
};

export default RewardHeader;
