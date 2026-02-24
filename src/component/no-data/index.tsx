import { View } from "react-native"
import styles from "./styles"
import Text from "../text"
import Images from "../../assets"



const NoData: React.FC = () => {
    return (
        <View style={styles.container}>
            <Images.Svg.NoDataFound />
            {/* <Text style={styles.text}>
                No Data Found
            </Text> */}
        </View>
    )
}

export default NoData