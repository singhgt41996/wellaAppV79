import { ScrollView, TextInput, Touchable, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import CustomHeader from "../../../../component/header"
import styles from "./styles"
import CustomButton from "../../../../component/button"
import { IPasswordReset } from "./types"
import Text from "../../../../component/text"


const PasswordReset: React.FC<IPasswordReset> = ({
    navigation
}) => {

    const resetPassword = () => {
        navigation.navigate('NewPassword')
    }

    return (
        <SafeAreaView style={styles.container}>
            <CustomHeader title="" isWhite={true} />
            <ScrollView style={styles.pageView}>
                <View>
                    <Text style={styles.title}>Password reset</Text>
                    <Text style={styles.infoText}>Your password has been successfully reset.
                        click confirm to set a new password</Text>

                    <CustomButton title="Confirm" onPress={resetPassword} buttonStyle={styles.buttonWrapper} textStyle={styles.buttonText} />


                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default PasswordReset