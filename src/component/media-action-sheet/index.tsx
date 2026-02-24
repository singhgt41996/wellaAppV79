import React, { useState } from "react";
import { View, ScrollView, Modal, Pressable, Alert, TextInput, StyleSheet, Keyboard, TouchableOpacity } from "react-native";
import { ModalProps } from "./types";
import { styles } from "./styles";

import Images from "../../assets";
import Text from "../text";
import CustomButton from "../button";



const MediaActionSheet: React.FC<ModalProps> = ({
    modalVisible,
    onCloseModal,
    modalProps
}) => {

    const closeModel = (value: any) => {
        onCloseModal(value)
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
                        {/* <View style={styles.closeButtonWrapper}>
                            <Pressable style={styles.closeBtn} onPress={() => closeModel()}>
                                <Images.Svg.CloseCircle />
                            </Pressable>
                        </View>

                        <View style={styles.headingWrapper}>
                            <Text style={styles.heading}>
                                Email Verification
                            </Text>
                        </View> */}

                        <TouchableOpacity style={styles.buttonWrapper} onPress={() => closeModel('Camera')}>
                            <View style={styles.buttonIconWrapper}>
                                <Images.Svg.Camera width={25} height={25} />
                            </View>
                            <View style={styles.buttonTextWrapper}>
                                <Text style={styles.buttonText}>
                                    Camera
                                </Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.buttonWrapper} onPress={() => closeModel('Gallery')}>
                            <View style={styles.buttonIconWrapper}>
                                <Images.Svg.Gallery width={25} height={25} />
                            </View>
                            <View style={styles.buttonTextWrapper}>
                                <Text style={styles.buttonText}>
                                    Gallery
                                </Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.buttonWrapper} onPress={() => closeModel('Close')}>
                            <View style={styles.buttonIconWrapper}>
                                <Images.Svg.CloseCircle width={25} height={25} />
                            </View>
                            <View style={styles.buttonTextWrapper}>
                                <Text style={styles.buttonText}>
                                    Close
                                </Text>
                            </View>
                        </TouchableOpacity>


                    </View>
                </View>
            </View>
        </Modal>
    )
}

export default MediaActionSheet
