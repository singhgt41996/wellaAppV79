import { launchImageLibrary, ImageLibraryOptions, ImagePickerResponse } from 'react-native-image-picker';

export const selectImage = (): Promise<string> => {
    return new Promise((resolve, reject) => {
        const options: ImageLibraryOptions = {
            mediaType: 'photo',
            includeBase64: true,
            quality: 1,
        };

        launchImageLibrary(options, (response: ImagePickerResponse) => {
            if (response.didCancel) {
                reject(new Error('Image selection cancelled'));
            } else if (response.errorCode) {
                reject(new Error(response.errorMessage || 'An unknown error occurred'));
            } else {
                const { assets } = response;
                if (assets && assets.length > 0 && assets[0].base64) {
                    resolve('data:image/png;base64,' + assets[0].base64);
                } else {
                    reject(new Error('No image selected or image data is missing'));
                }
            }
        });
    });
};
