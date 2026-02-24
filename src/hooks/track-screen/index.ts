// hooks/useTrackScreen.ts
import {useEffect} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import React from 'react';

const useTrackScreen = (screenName: string) => {
  console.log('Tracking screen:', screenName);
  // Firebase analytics - lazy load to avoid initialization errors
  import('@react-native-firebase/analytics')
    .then(analytics => {
      analytics.default().logEvent('screen_view', {
        screen_name: screenName,
        screen_class: screenName,
      });
    })
    .catch(err => console.log('Analytics not ready:', err.message));
};

// Analytics utility functions
export const analyticsService = {
  // Track screen view
  trackScreen: (screenName: string) => {
    console.log('Tracking screen:', screenName);
    import('@react-native-firebase/analytics')
      .then(analytics => {
        analytics.default().logEvent('screen_view', {
          screen_name: screenName,
          screen_class: screenName,
        });
      })
      .catch(err => console.log('Analytics not ready:', err.message));
  },

  // Set user ID (mobile number)
  setUserId: async (userId: string) => {
    try {
      const analytics = (await import('@react-native-firebase/analytics'))
        .default;
      await analytics().setUserId(userId);
      console.log('User ID set successfully:', userId);
    } catch (error) {
      console.error('Error setting user ID:', error);
    }
  },

  // Log custom event
  logEvent: async (eventName: string, properties: object = {}) => {
    try {
      const analytics = (await import('@react-native-firebase/analytics'))
        .default;
      await analytics().logEvent(eventName, properties);
      console.log('Event logged:', eventName, properties);
    } catch (error) {
      console.error('Error logging event:', error);
    }
  },

  // Set user property
  setUserProperty: async (key: string, value: string) => {
    try {
      const analytics = (await import('@react-native-firebase/analytics'))
        .default;
      await analytics().setUserProperty(key, value);
      console.log('User property set:', key, value);
    } catch (error) {
      console.error('Error setting user property:', error);
    }
  },

  // Set analytics collection enabled/disabled
  setEnabled: async (enabled: boolean) => {
    try {
      const analytics = (await import('@react-native-firebase/analytics'))
        .default;
      await analytics().setAnalyticsCollectionEnabled(enabled);
      console.log('Analytics collection enabled:', enabled);
    } catch (error) {
      console.error('Error setting analytics enabled:', error);
    }
  },
};

export default useTrackScreen;
