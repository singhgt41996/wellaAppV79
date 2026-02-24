import AsyncStorage from "@react-native-async-storage/async-storage";

export const rootPersistConfig = {
    key: 'root',
    storage: AsyncStorage,
    blacklist: ['LoaderSlice', 'SalonPerformance', 'AppUpdateSlice']
};

export const authPersistConfig = {
    key: 'auth',
    storage: AsyncStorage,
};


