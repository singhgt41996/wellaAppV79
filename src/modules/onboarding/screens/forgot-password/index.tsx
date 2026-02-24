import { ScrollView, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import CustomHeader from "../../../../component/header"
import styles from "./styles"
import CustomButton from "../../../../component/button"
import { IForgotPassword } from "./types"
import Text from "../../../../component/text"


const ForgotPassword: React.FC<IForgotPassword> = ({
    navigation
}) => {

    const resetPassword = () => {
        navigation.navigate('PasswordOtp')
    }
    return (
        <SafeAreaView style={styles.container}>
            <CustomHeader title="" isWhite={true} />
            <ScrollView style={styles.pageView}>
                <View>
                    <Text style={styles.title}>Forgot password</Text>
                    <Text style={styles.infoText}>Please enter your Mobile number to reset the password</Text>
                    <View style={styles.inputWrapper}>
                        <Text style={styles.inputLabel}>
                            Mobile number
                        </Text>
                        <TextInput placeholder="Enter your Mobile number" style={styles.input} allowFontScaling={false} />
                    </View>
                    <CustomButton title="Reset Password" onPress={resetPassword} buttonStyle={styles.buttonWrapper} textStyle={styles.buttonText} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default ForgotPassword