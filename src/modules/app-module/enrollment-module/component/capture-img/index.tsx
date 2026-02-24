import {Image, TouchableOpacity, View} from 'react-native';
import {getStyles} from './styles';
import Images from '../../../../../assets';
import {ClickPictureProps} from './types';
import Text from '../../../../../component/text';
import {useAppTheme} from '../../../../../constants/theme';

const CaptureImg: React.FC<ClickPictureProps> = ({
  title,
  captureImg,
  isImageCaptured,
  removeImg,
  label,
  isRequred,
  isView,
  wantCross = false,
}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  return (
    <View style={styles.container}>
      {!isImageCaptured ? (
        <View style={styles.imgWrapper}>
          <Text style={styles.imgText}>
            {label} {isRequred && '*'}
          </Text>
          <TouchableOpacity style={styles.captuerImag} onPress={captureImg}>
            <Image source={Images.Png.ClickPicture} style={styles.userImg} />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.selectedImageWraper}>
          <TouchableOpacity style={styles.imgDeatilWrapper}>
            <Images.Svg.SelectedFile style={styles.fileIcon} />
            <View style={styles.imgNameWrapper}>
              <Text style={styles.imgName}>{title}</Text>
              <Text style={styles.imgSize}>Size. 138kb</Text>
            </View>
          </TouchableOpacity>
          {wantCross && (
            <TouchableOpacity style={styles.closeWrapper} onPress={removeImg}>
              {isView ? (
                <Text style={styles.viewText}>View</Text>
              ) : (
                <Images.Svg.RemoveFile style={styles.closeImg} />
              )}
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

export default CaptureImg;
