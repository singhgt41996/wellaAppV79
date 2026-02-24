import Reactotron from 'reactotron-react-native';
import {reactotronRedux} from 'reactotron-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

const reactotron = Reactotron.configure({
  name: 'Wella App',
  host: 'localhost', // Change to your computer's IP if testing on physical device
})
  .setAsyncStorageHandler(AsyncStorage)
  .useReactNative({
    asyncStorage: true, // Track AsyncStorage
    networking: {
      // Track network requests
      ignoreUrls: /symbolicate/,
    },
    editor: false, // Set to true if you want to open files in your editor
    errors: {veto: stackFrame => false}, // Show all errors
    overlay: false, // Overlay for inspector
  })
  .use(reactotronRedux())
  .connect();

// Clear Reactotron on app load
reactotron.clear!();

// Expose Reactotron globally for easier debugging
if (__DEV__) {
  // @ts-ignore
  console.tron = reactotron;
  console.log('🔥 Reactotron Configured');
  console.log('💡 Use console.tron.log() to log to Reactotron');
  console.log('💡 View Redux state in the Reactotron app');
}

// Export for use in Redux store
export default reactotron;
