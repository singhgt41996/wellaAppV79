import {SafeAreaView} from 'react-native-safe-area-context';
import CustomHeader from '../../../../../component/header';
import {IBrandVideo} from './types';
import {getStyles} from './style';
import {useAppTheme} from '../../../../../constants/theme';
import {View, Dimensions} from 'react-native';
import Video from 'react-native-video';
import WebView from 'react-native-webview';
import YoutubePlayer from 'react-native-youtube-iframe';
import {useState, useCallback} from 'react';

// Helper function to extract YouTube video ID from URL
const getYoutubeVideoId = (url: string): string | null => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

const BrandVideo: React.FC<IBrandVideo> = ({navigation, route}) => {
  const theme = useAppTheme();
  const styles = getStyles(theme);
  const [routerData, setRouterData] = useState<any>(route.params);
  const [playing, setPlaying] = useState(false);

  console.log('routerData:::', routerData.value);

  const videoUrl = routerData?.value?.video_url;
  const youtubeVideoId = getYoutubeVideoId(videoUrl);

  const onStateChange = useCallback((state: string) => {
    if (state === 'ended') {
      setPlaying(false);
    }
  }, []);

  const screenWidth = Dimensions.get('window').width;
  const playerHeight = (screenWidth - 32) * (9 / 16); // 16:9 aspect ratio with padding

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="Brand Zone" isWhite={false} />
      {videoUrl && youtubeVideoId ? (
        // Use YouTube Player for YouTube videos
        <View style={styles.videoContainer}>
          <YoutubePlayer
            height={playerHeight}
            width={screenWidth - 32}
            play={playing}
            videoId={youtubeVideoId}
            onChangeState={onStateChange}
          />
        </View>
      ) : videoUrl ? (
        // Fallback to WebView for non-YouTube videos
        <View style={styles.videoContainer}>
          <WebView
            source={{uri: videoUrl}}
            style={styles.video}
            allowsInlineMediaPlayback={true}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            mediaPlaybackRequiresUserAction={false}
            startInLoadingState={true}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export default BrandVideo;
