import { SafeAreaView } from "react-native-safe-area-context"
import CustomHeader from "../../../../component/header"
import { ScrollView, View } from "react-native"
import CustomButton from "../../../../component/button"
import styles from "./styles"
import { IPasswordSuccess } from "./types"
import Images from "../../../../assets"
import { useDispatch, useSelector } from "react-redux"
import { login, setToken } from "../../slice/index.slice"
import Text from "../../../../component/text"
import store, { AppDispatch } from "../../../../redux-store"

const PasswordSuccess: React.FC<IPasswordSuccess> = ({
    navigation,
    route
}) => {
    const dispatch = useDispatch<AppDispatch>();
    const routerData: any = route.params;

    const next = async () => {
        console.log(routerData)
        // return
        // const isUserLogin = useSelector((state: any) => state.AuthSlice.token);
        // await dispatch(setToken(routerData?.access_token))
        // navigation.navigate('Dashboard')
        navigation.navigate('Login')
        // console.log(isUserLogin)
    }

    return (
        <SafeAreaView style={styles.container}>
            <CustomHeader title="" isWhite={true} />
            <ScrollView style={styles.pageView}>
                <View>
                    <View style={styles.imgWrapper}>
                        <Images.Svg.passwordSuccess />
                    </View>
                    <View style={styles.headingWrapper}>
                        <Text style={styles.heading}>
                            Congratulations !
                        </Text>
                        <Text style={styles.infoText}>
                            Password set successfully
                            You’ll be redirected to the
                            login screen now
                        </Text>
                    </View>
                    <CustomButton title="Continue" onPress={next} buttonStyle={styles.buttonWrapper} textStyle={styles.textWrapper} />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default PasswordSuccess