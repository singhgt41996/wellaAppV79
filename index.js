/**
 * @format
 */

import { AppRegistry, LogBox } from 'react-native';
import App from './src';
import { name as appName } from './app.json';

// Firebase will be initialized in src/index.tsx before any Firebase modules are used
// Background message handler is registered in src/index.tsx after Firebase is initialized

LogBox.ignoreAllLogs()

AppRegistry.registerComponent(appName, () => App);
