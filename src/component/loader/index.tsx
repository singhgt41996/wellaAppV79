import { Image, View } from "react-native"
import Images from "../../assets"
import LottieView from "lottie-react-native";

const CustomLoader: React.FC = () => {
    return (
        <View style={{
            justifyContent: 'center', alignItems: 'center',
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.3)'
        }}>
            {/* <Images.Svg.Logo /> */}

            {/* <Image
                source={require('../../assets/images/gif/loading.gif')}
                style={{ backgroundColor: '#e1e1e1', borderRadius: 100 }} /> */}
            <LottieView style={{ height: 150, width: 150 }} source={Images.Lottie.loader} autoPlay loop />
        </View>
    )
}

export default CustomLoader