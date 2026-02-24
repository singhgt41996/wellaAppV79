import {NavigationContainerRef} from '@react-navigation/native';
import React from 'react';

// export const navigationRef: React.RefObject<NavigationContainerRef<{}>> = React.createRef();

// export function navigate(name: never, params?: unknown) {
//     if (navigationRef) {
//         navigationRef.current?.navigate(name, params);
//     }
// }

import {createNavigationContainerRef} from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export function navigate(name: string, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}
