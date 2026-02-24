import React, { useState } from "react";
import { View, ScrollView, Modal, Pressable, Alert, TextInput, StyleSheet, Keyboard, TouchableOpacity, Platform, Linking } from "react-native";
import { ModalProps } from "./types";
import { styles } from "./styles";

import Images from "../../assets";
import Text from "../text";
import CustomButton from "../button";



const UpdateModal: React.FC<ModalProps> = ({
    modalVisible,
    modalProps
}) => {

    const redirect = () => {
        if (Platform.OS == 'ios') {
            if (modalProps?.ios_address) {
                Linking.openURL(modalProps?.ios_address)
            }
        } else if (Platform.OS == 'android') {
            if (modalProps?.android_address) {
                Linking.openURL(modalProps?.android_address)
            }
        } else {
            console.log("platform not support")
        }
    }
    return (

        <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
                modalVisible = !modalVisible
            }}>

            <View style={styles.modalAlign}>
                <View style={styles.modalContiner}>

                    <View style={styles.modalView}>


                        <View style={styles.headingWrapper}>
                            <Text style={styles.heading}>
                                {modalProps?.title}
                            </Text>
                            <Text style={styles.info_text}>
                                {modalProps?.info}
                            </Text>
                        </View>
                        {
                            modalProps?.is_button_enable &&
                            <View style={{ paddingHorizontal: 15 }}>
                                <CustomButton title="Continue" onPress={redirect} buttonStyle={styles.buttonStyle} textStyle={styles.textStyle} />
                            </View>
                        }
                    </View>
                </View>
            </View>
        </Modal>
    )
}

export default UpdateModal
