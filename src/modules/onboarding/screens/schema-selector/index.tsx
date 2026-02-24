import React from 'react';
import {View, TouchableOpacity, StatusBar, Image} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {
  setActiveSchema,
  setToken,
  setNeedsSchemaSelection,
} from '../../slice/index.slice';
import {styles} from './styles';
import Text from '../../../../component/text';
import {STATIC_THEME} from '../../../../constants/theme';
import CustomHeader from '../../../../component/header';
import {ISchemaSelector} from './types';
import Images from '../../../../assets';

const SchemaSelector: React.FC<ISchemaSelector> = ({navigation, route}) => {
  const dispatch = useDispatch();
  const {schemaConfigs, userSchemas, user, schemaTokens, needsSchemaSelection} =
    useSelector((state: any) => state.AuthSlice || {});

  // Check if this page is shown from login flow or from profile screen
  // If needsSchemaSelection is true, we just came from login (no header needed)
  // If false, we're in the app after login from profile screen (show header with back button)
  const isFromLoginFlow = needsSchemaSelection === true;

  // Debug logging
  console.log('🔍 SchemaSelector Data:', {
    schemaConfigs,
    userSchemas,
    user,
    schemaTokens,
    availableSchemas: Object.keys(schemaTokens || {}),
    isFromLoginFlow,
    needsSchemaSelection,
  });

  const handleSchemaSelection = (schemaName: string) => {
    console.log('🎯 Schema selected:', schemaName);

    // Set active schema
    dispatch(setActiveSchema(schemaName));

    // Get token for selected schema from Redux state
    const schemaToken = schemaTokens?.[schemaName];
    if (schemaToken) {
      console.log(`✅ Setting token for schema ${schemaName}`);
      dispatch(setToken(schemaToken));

      // Mark that schema selection is complete
      dispatch(setNeedsSchemaSelection(false));

      // Navigate to dashboard
      console.log(`🚀 Navigating to dashboard for schema ${schemaName}`);
      (navigation as any).navigate('Main');
    } else {
      console.log(`⚠️ No token found for schema ${schemaName}`);
    }
  };

  // Get schema display info
  const getSchemaInfo = (schemaName: string) => {
    const config = schemaConfigs.find(
      (cfg: any) => cfg.schema_name === schemaName,
    );

    return {
      name: schemaName === 'public' ? 'Wella Plus' : 'WP Naturals',
      logo: config?.app_logo,
      color: config?.background_color || STATIC_THEME.primaryBackground,
      isPublicWithoutLogo: schemaName === 'public' && !config?.app_logo,
    };
  };

  return (
    <>
      <SafeAreaView style={styles.container}>
        <StatusBar
          backgroundColor={STATIC_THEME.white}
          barStyle="dark-content"
        />
        {!isFromLoginFlow && (
          <CustomHeader
            title="Change Role"
            isWhite={true}
            onBack={() => navigation.goBack()}
          />
        )}
        <View style={styles.content}>
          <Text style={styles.title}>Select Your Workspace</Text>
          <Text style={styles.subtitle}>
            Choose which brand you want to work with
          </Text>

          {userSchemas.length === 0 ? (
            <Text style={styles.subtitle}>No schemas available</Text>
          ) : (
            <View style={styles.schemaList}>
              {userSchemas.map((schemaName: string) => {
                const info = getSchemaInfo(schemaName);
                return (
                  <TouchableOpacity
                    key={schemaName}
                    style={[styles.schemaCard, {borderColor: info.color}]}
                    onPress={() => handleSchemaSelection(schemaName)}>
                    {info.isPublicWithoutLogo ? (
                      <Images.Svg.LandingLogo
                        width={70}
                        height={70}
                        style={{marginBottom: 10}}
                      />
                    ) : info.logo ? (
                      <Image
                        source={{uri: info.logo}}
                        style={styles.logo}
                        resizeMode="contain"
                      />
                    ) : null}
                    <Text style={styles.schemaName}>{info.name}</Text>
                    <View
                      style={[
                        styles.colorIndicator,
                        {backgroundColor: info.color},
                      ]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      </SafeAreaView>
    </>
  );
};

export default SchemaSelector;
