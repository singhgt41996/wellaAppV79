# Reactotron Setup Guide

## ✅ Installation Complete

Reactotron has been successfully integrated into your Wella App!

## 🚀 How to Use

### 1. Download Reactotron Desktop App

Download the Reactotron desktop app for your OS:

- **macOS**: `brew install --cask reactotron`
- **Or download from**: https://github.com/infinitered/reactotron/releases

### 2. Start Reactotron Desktop App

1. Open the Reactotron app
2. It will automatically listen on `localhost:9090`

### 3. Run Your React Native App

```bash
# For iOS
npm run ios

# For Android
npm run android
```

### 4. View Redux State

Once your app is running, you'll see "Wella App" connected in Reactotron. You can:

- **Timeline**: View all Redux actions in real-time
- **State**: Inspect current Redux state (AuthSlice, LoaderSlice, etc.)
- **AsyncStorage**: View all stored data
- **API Calls**: Monitor all network requests
- **Subscriptions**: Subscribe to specific state changes

## 🎯 Features Available

### Redux State Inspector

- View entire Redux state tree
- See state changes in real-time
- Time-travel debugging (replay actions)
- Dispatch actions manually

### API Monitoring

- See all axios requests/responses
- View request headers, body, and URL
- Track API errors
- Monitor request timing

### AsyncStorage Inspector

- View all keys and values
- Manually edit stored data
- Clear specific keys

### Custom Logging

You can use `console.tron.log()` in your code for enhanced logging:

```typescript
// Regular console.log
console.log('Normal log');

// Log to Reactotron with better formatting
console.tron.log('This appears in Reactotron!');
console.tron.log({
  schema: activeSchema,
  token: schemaToken,
  url: apiUrl,
});

// Display images
console.tron.image({
  uri: 'https://example.com/image.png',
  preview: 'Image preview',
});
```

## 🔍 Debugging Redux

### View Active Schema & Theme

In Reactotron → State tab, navigate to:

```
AuthSlice → activeSchema
AuthSlice → activeTheme
AuthSlice → schemaConfigs
AuthSlice → schemaTokens
```

### Track Actions

In Timeline tab, you'll see all dispatched actions:

- `userLogin/fulfilled`
- `setActiveSchema`
- `setActiveTheme`
- `userDashboard/fulfilled`

Click any action to see:

- Action payload
- State before/after
- Time taken
- Stack trace

## 📱 Testing on Physical Device

If testing on a physical device, update the Reactotron config:

```typescript
// src/reactotron.config.ts
const reactotron = Reactotron.configure({
  name: 'Wella App',
  host: '192.168.1.100', // Replace with your computer's IP
});
```

Find your IP:

- macOS: `ifconfig | grep "inet " | grep -v 127.0.0.1`
- Windows: `ipconfig`

## 🐛 Troubleshooting

### App not connecting to Reactotron

1. Make sure Reactotron desktop app is running
2. Check that both app and Reactotron are on same network
3. Try `adb reverse tcp:9090 tcp:9090` for Android emulator
4. Restart Metro bundler: `npm start --reset-cache`

### Can't see Redux state

1. Check that `reactotron-redux` is properly installed
2. Verify Redux store is using Reactotron enhancer
3. Look for "🔥 Reactotron Configured" in Metro logs

### Network requests not showing

1. Axios interceptor should automatically track requests
2. Check Reactotron → Timeline → Network tab
3. Requests to `/symbolicate` are ignored by default

## 📊 Key Benefits

✅ **Real-time Redux State Inspection** - See your entire state tree
✅ **Time-Travel Debugging** - Replay actions to debug issues
✅ **API Request Monitoring** - Track all axios calls automatically
✅ **AsyncStorage Viewer** - Inspect persisted data
✅ **Performance Monitoring** - Track action and render times
✅ **Better Logging** - Enhanced console.log with structure

## 🎨 Viewing Dynamic Themes

To debug theme changes:

1. Open Reactotron → State → AuthSlice
2. Watch `activeTheme` object update when:

   - User selects different schema
   - Login completes
   - OTP verified

3. Compare with `schemaConfigs` to verify theme mapping

## 📝 Example Debugging Session

1. **Login Flow**:

   - Watch `userLogin/fulfilled` action
   - See `schemaConfigs` populated
   - Check `activeSchema` set correctly
   - Verify `activeTheme` computed from schema_data

2. **API Debugging**:

   - Timeline shows request to `/user/userdashboard`
   - Click to see full URL with program_id & group_code
   - View request/response headers
   - Check schema-specific token used

3. **Theme Debugging**:
   - Navigate to FAQ screen
   - Check State → AuthSlice → activeTheme
   - Verify backgroundColor matches theme.primaryBackground

---

**Happy Debugging! 🎉**

For more info: https://github.com/infinitered/reactotron
