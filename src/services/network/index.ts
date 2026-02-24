import NetInfo from '@react-native-community/netinfo';

const NetworkService = {
    async isConnected(): Promise<boolean> {
        const state = await NetInfo.fetch();
        return state.isConnected ?? false;
    },

    subscribeToNetworkChanges(callback: (isConnected: boolean) => void) {
        const unsubscribe = NetInfo.addEventListener(state => {
            callback(state.isConnected ?? false);
        });

        return unsubscribe;
    },
};

export default NetworkService;
