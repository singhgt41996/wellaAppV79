import React, { useState } from 'react';
import { View, TouchableOpacity, Modal, FlatList } from 'react-native';
import { CustomSelectBoxProps } from './types';
import { getComponentStyle, getComponentTextStyle, styles } from './styles';
import Images from '../../assets';
import Text from '../text';



const CustomSelectBoxWithLabel = <T extends object>({
    title,
    options,
    selectedValue,
    onSelect,
    labelKey = 'label',
    valueKey = 'value',
    disable = false
}: CustomSelectBoxProps) => {
    const [modalVisible, setModalVisible] = useState(false);
    // const [tempSelection, setTempSelection] = useState(selectedValue);
    const [tempSelection, setTempSelection] = useState(selectedValue);

    const handleSelect = (item: T) => {
        setTempSelection(item);
    };

    const handleConfirm = () => {
        onSelect(tempSelection!);
        setModalVisible(false);
    };

    const handleCancel = () => {
        setTempSelection(selectedValue);
        setModalVisible(false);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.selectBox, getComponentStyle(disable)]}
                onPress={() => setModalVisible(true)}
                disabled={disable}
            >
                <Text style={styles.selectLabel}>
                    {title}
                </Text>
                <Text style={[styles.selectedText, getComponentTextStyle(disable)]}>
                    {selectedValue ? (selectedValue[labelKey] as unknown as string) : 'Select an option'}
                </Text>
                <View style={styles.selectImage}>
                    <Images.Svg.SelectBox />
                </View>
            </TouchableOpacity>

            <Modal
                transparent={true}
                visible={modalVisible}
                onRequestClose={handleCancel}
            >
                <View style={styles.modalBackground}>
                    <View style={styles.modalContainer}>
                        <FlatList
                            data={options}
                            keyExtractor={(item) => (item[valueKey] as unknown as string)}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.option,
                                        (item[valueKey] === tempSelection?.[valueKey]) && styles.selectedOption
                                    ]}
                                    onPress={() => handleSelect(item)}
                                >
                                    <Text style={styles.optionText} numberOfLines={1} ellipsizeMode="tail">
                                        {item[labelKey] as unknown as string}
                                    </Text>
                                    {(item[valueKey] === tempSelection?.[valueKey]) && (
                                        <View style={styles.checkIconWrapper}>
                                            <Images.Svg.Check color={'#fff'} />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                style={styles.button}
                                onPress={handleCancel}
                            >
                                <Text style={styles.buttonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.button}
                                onPress={handleConfirm}
                            >
                                <Text style={styles.buttonText}>OK</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default CustomSelectBoxWithLabel;

