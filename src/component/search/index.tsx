import { TextInput, View } from "react-native"
import { SearchProps } from "./types"
import { styles } from "./styles"
import Images from "../../assets"


const CustomSearch: React.FC<SearchProps> = ({
    value,
    onChangeText,
    placeHolder
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.iconWrapper}>
                <Images.Svg.SearchIcon />
            </View>
            <View style={styles.inputWrapper}>
                <TextInput
                    style={styles.input}
                    placeholder={placeHolder ? placeHolder : "Search"}
                    value={value}
                    onChangeText={onChangeText}
                    allowFontScaling={false}
                    placeholderTextColor="#A1A1A1"
                />
            </View>
        </View>
    )
}
export default CustomSearch