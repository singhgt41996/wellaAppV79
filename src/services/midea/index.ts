// services/imageService.js

import { Alert, Platform } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

// Helper function to get permission status
const checkPermission = async () => {
    const permission = Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
    const result = await check(permission);
    return result;
};

// Helper function to request permission
const requestPermission = async () => {
    const permission = Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA;
    const result = await request(permission);
    return result;
};

// Function to launch camera and handle permissions
export const picImage = async () => {
    try {
        let permissionStatus = await checkPermission();

        if (permissionStatus !== RESULTS.GRANTED) {
            permissionStatus = await requestPermission();
        }

        if (permissionStatus === RESULTS.GRANTED) {
            const result: any = await launchCamera({
                mediaType: "photo",
                quality: 0.3, // Optional: Adjust the quality as needed
                includeBase64: true
            });

            // Check if the result is valid
            if (result.didCancel) {
                Alert.alert('Camera operation cancelled.');
                return null;
            } else if (result.errorCode) {
                Alert.alert(`Error: ${result.errorMessage}`);
                return null;
            } else if (result.assets && result.assets[0] && result.assets[0].base64) {
                // Ensure the base64 is a valid string
                const base64Image = result.assets[0].base64;
                if (base64Image.length > 0) {
                    return 'data:image/png;base64,' + base64Image;
                } else {
                    Alert.alert('Image data is empty.');
                    return null;
                }
            } else {
                Alert.alert('No image data found.');
                return null;
            }
        } else {
            Alert.alert('Please provide camera permission to proceed further.');
            return null;
        }
    } catch (error) {
        console.error('Error while trying to access the camera:', error);
        Alert.alert('An error occurred while trying to access the camera.');
        return null;
    }
};
