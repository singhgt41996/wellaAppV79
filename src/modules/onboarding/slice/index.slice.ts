import {createSlice} from '@reduxjs/toolkit';
import {
  loginAction,
  logoutAction,
  setFcmAction,
  setTokenAction,
} from './auth.actions';
import {
  logoutUser,
  userLogin,
  userOtp,
  verifyPassword,
  confirmPassword,
  userPasswordResetOtp,
  acceptTermsandCondition,
} from './auth.thunk';
import {
  createThemeFromSchema,
  DEFAULT_APP_THEME,
} from '../../../constants/theme';

const initialState = {
  value: false,
  token: '', // Current active schema token
  list: [],
  user: null,
  fcm: '',
  schemaConfigs: [], // Array of DynamicTheme objects from API
  activeSchema: 'public', // Currently active schema name (public/wp_naturals)
  activeTheme: DEFAULT_APP_THEME, // Computed theme object from active schema
  needsSchemaSelection: false, // True if SR has multiple schemas to choose from
  userSchemas: [], // Array of schema names user has access to (e.g., ['public', 'wp_naturals'])
  schemaTokens: {}, // Object mapping schema names to their tokens {public: token1, wp_naturals: token2}
};

// const dispatch = useDispatch();
const auth = createSlice({
  name: 'auth',
  initialState: initialState,
  reducers: {
    login: loginAction,
    logout: logoutAction,
    setFcm: setFcmAction,
    setToken: setTokenAction,
    updateUserField: (state: any, action) => {
      if (state.user) {
        state.user = {
          ...state.user,
          [action.payload.field]: action.payload.value,
        };
      }
    },
    setSchemaConfigs: (state: any, action) => {
      state.schemaConfigs = action.payload;
    },
    setActiveSchema: (state: any, action) => {
      state.activeSchema = action.payload;

      // Compute and store theme for the new active schema
      const schemaData = state.schemaConfigs?.find(
        (config: any) => config.schema_name === action.payload,
      );

      console.log('🔄 setActiveSchema called:', {
        newSchema: action.payload,
        schemaConfigsAvailable: state.schemaConfigs?.length || 0,
        foundSchemaData: !!schemaData,
        schemaDataFields: schemaData ? Object.keys(schemaData) : [],
      });

      state.activeTheme = createThemeFromSchema(schemaData);

      console.log('✅ Schema manually set to:', action.payload);
      console.log('🎨 Theme updated for schema:', action.payload);
      console.log(
        '🎨 New theme primaryBackground:',
        state.activeTheme.primaryBackground,
      );
    },
    setActiveTheme: (state: any, action) => {
      state.activeTheme = action.payload;
      console.log('🎨 Theme manually updated');
    },
    setNeedsSchemaSelection: (state: any, action) => {
      state.needsSchemaSelection = action.payload;
      console.log('✅ needsSchemaSelection set to:', action.payload);
    },
    resetToPublic: (state: any) => {
      state.activeSchema = 'public';
      state.activeTheme = DEFAULT_APP_THEME;
      state.schemaConfigs = [];
      state.needsSchemaSelection = false;
      console.log('🔄 Reset to public schema');
    },
  },
  extraReducers(builder) {
    //login
    builder.addCase(userLogin.pending, (state, action) => {
      // dispatch(startLoader())
    });
    builder.addCase(userLogin.fulfilled, (state, action) => {
      const userSchemas = action.payload?.user_schemas || [];
      const userRoleId = action.payload?.user_role_id;
      const schemaData = action.payload?.schema_data || [];

      // Store schema configs and user schemas from login response
      state.schemaConfigs = schemaData;
      state.userSchemas = userSchemas;
      state.userSchemas = userSchemas;

      // Case 1: No schema_data (SR with only public access)
      if (schemaData.length === 0) {
        state.activeSchema = 'public';
        state.activeTheme = DEFAULT_APP_THEME; // Use default theme
        state.needsSchemaSelection = false;
        console.log('✅ User with public-only access - using BaseUrl');
      }
      // Case 2: SR (role_id 10) with multiple schemas
      else if (userRoleId === 10 && userSchemas.length > 1) {
        state.activeSchema = 'public'; // Stay on public URL during onboarding
        state.activeTheme = DEFAULT_APP_THEME; // Use default theme until selection
        state.needsSchemaSelection = true;
        console.log(
          '✅ SR with multiple schemas - staying on public URL until schema selection',
        );
      }
      // Case 3: Single schema (Owner/Manager/SR with 1 schema)
      else {
        state.activeSchema = schemaData[0]?.schema_name || 'public';
        console.log('🎨 Computing theme for single schema:', {
          schemaName: state.activeSchema,
          schemaDataFields: schemaData[0] ? Object.keys(schemaData[0]) : [],
          fullSchemaData: schemaData[0],
        });
        state.activeTheme = createThemeFromSchema(schemaData[0]); // Apply schema theme
        state.needsSchemaSelection = false;
        console.log(
          '✅ Single schema user - using schema URL:',
          state.activeSchema,
        );
        console.log('🎨 Theme applied for schema:', state.activeSchema);
        console.log(
          '🎨 Theme primaryBackground:',
          state.activeTheme.primaryBackground,
        );
      }

      console.log('✅ Login successful:', {
        activeSchema: state.activeSchema,
        needsSchemaSelection: state.needsSchemaSelection,
        userRole: userRoleId,
        schemasCount: userSchemas.length,
        schemaDataCount: schemaData.length,
      });
      // dispatch(stopLoader())
    });
    builder.addCase(userLogin.rejected, (state, action) => {});

    //login
    builder.addCase(userOtp.pending, (state, action) => {
      // dispatch(startLoader())
    });
    builder.addCase(userOtp.fulfilled, (state, action) => {
      console.log('🔐 userOtp.fulfilled - Payload:', {
        schema_data: action.payload?.schema_data,
        user_schemas: action.payload?.user_schemas,
        is_terms_accept: action.payload?.is_terms_accept,
        schema_tokens: action.payload?.schema_tokens,
        access_token: action.payload?.access_token,
        needsSchemaSelection: state.needsSchemaSelection,
        activeSchema: state.activeSchema,
      });

      // Initialize schemaTokens with public token
      const newSchemaTokens: any = {
        public: action.payload?.access_token,
      };

      // Parse additional schema tokens if present
      // Format: {schema_name}_device_token
      if (
        action.payload?.schema_tokens &&
        typeof action.payload.schema_tokens === 'object'
      ) {
        Object.entries(action.payload.schema_tokens).forEach(
          ([key, value]: any) => {
            // Extract schema name from key like 'wp_naturals_device_token'
            const schemaName = key.replace('_device_token', '');
            newSchemaTokens[schemaName] = value;
            console.log(`✅ Stored token for schema: ${schemaName}`);
          },
        );
      }

      // For single-schema users (Manager/Owner), also store token under active schema name
      // This ensures the token is available when looking up by activeSchema
      if (
        !state.needsSchemaSelection &&
        state.activeSchema &&
        state.activeSchema !== 'public' &&
        !newSchemaTokens[state.activeSchema]
      ) {
        newSchemaTokens[state.activeSchema] = action.payload?.access_token;
        console.log(
          `✅ Single-schema user: Stored token under active schema '${state.activeSchema}'`,
        );
      }

      // Store all tokens in Redux
      state.schemaTokens = newSchemaTokens;
      console.log(
        '🔑 All schema tokens stored:',
        Object.keys(state.schemaTokens),
      );

      // Only set token if terms are accepted AND user doesn't need to select schema
      // If needsSchemaSelection is true, token will be set after schema selection
      if (action.payload?.is_terms_accept == 1 && !state.needsSchemaSelection) {
        state.token = action.payload?.access_token;
        console.log('✅ Token set - navigating to dashboard');
      } else if (
        action.payload?.is_terms_accept == 1 &&
        state.needsSchemaSelection
      ) {
        console.log('⏸️ Token NOT set - user needs to select schema first');
      }
      state.user = action.payload;

      // Store schema configs if available from API
      // IMPORTANT: Only update if present in response, otherwise preserve from login
      if (
        action.payload?.schema_data &&
        action.payload.schema_data.length > 0
      ) {
        state.schemaConfigs = action.payload.schema_data;
        // Set active schema from user_schemas array or group_code
        const userSchemas = action.payload?.user_schemas || [];
        state.activeSchema =
          userSchemas[0] ||
          action.payload.schema_data[0]?.schema_name ||
          'public';

        // Apply theme for the selected schema
        const schemaData = action.payload.schema_data.find(
          (config: any) => config.schema_name === state.activeSchema,
        );
        console.log('🎨 Applying theme after OTP:', {
          activeSchema: state.activeSchema,
          foundSchemaData: !!schemaData,
          schemaDataFields: schemaData ? Object.keys(schemaData) : [],
          fullSchemaData: schemaData,
        });
        state.activeTheme = createThemeFromSchema(schemaData);

        console.log('✅ Schema set after OTP:', {
          activeSchema: state.activeSchema,
          schemaConfigsCount: state.schemaConfigs.length,
        });
        console.log(
          '🎨 Theme applied after OTP for schema:',
          state.activeSchema,
        );
        console.log(
          '🎨 Theme primaryBackground:',
          state.activeTheme.primaryBackground,
        );
      } else {
        // OTP response doesn't include schema_data - preserve from login
        console.log(
          'ℹ️ OTP response has no schema_data - preserving from login:',
          {
            activeSchema: state.activeSchema,
            schemaConfigsCount: state.schemaConfigs?.length || 0,
          },
        );
      }
      // dispatch(stopLoader())
    });
    builder.addCase(userOtp.rejected, (state, action) => {
      // dispatch(stopLoader())
    });

    //password
    builder.addCase(verifyPassword.pending, (state, action) => {
      // dispatch(startLoader())
    });
    builder.addCase(verifyPassword.fulfilled, (state, action) => {
      console.log('🔐 verifyPassword.fulfilled - Payload:', {
        schema_data: action.payload?.schema_data,
        user_schemas: action.payload?.user_schemas,
        is_terms_accept: action.payload?.is_terms_accept,
        schema_tokens: action.payload?.schema_tokens,
        access_token: action.payload?.access_token,
        activeSchema: state.activeSchema,
      });

      // Initialize schemaTokens with public token
      const newSchemaTokens: any = {
        public: action.payload?.access_token,
      };

      // Parse additional schema tokens if present
      if (
        action.payload?.schema_tokens &&
        typeof action.payload.schema_tokens === 'object'
      ) {
        Object.entries(action.payload.schema_tokens).forEach(
          ([key, value]: any) => {
            const schemaName = key.replace('_device_token', '');
            newSchemaTokens[schemaName] = value;
            console.log(`✅ Stored token for schema: ${schemaName}`);
          },
        );
      }

      if (action.payload?.is_terms_accept == 1) {
        state.token = action.payload?.access_token;
      }
      state.user = action.payload;

      // Store schema configs if available from API
      if (
        action.payload?.schema_data &&
        action.payload.schema_data.length > 0
      ) {
        state.schemaConfigs = action.payload.schema_data;
        const userSchemas = action.payload?.user_schemas || [];
        state.activeSchema =
          userSchemas[0] ||
          action.payload.schema_data[0]?.schema_name ||
          'public';

        // For single-schema users, also store token under active schema name
        if (
          state.activeSchema &&
          state.activeSchema !== 'public' &&
          !newSchemaTokens[state.activeSchema]
        ) {
          newSchemaTokens[state.activeSchema] = action.payload?.access_token;
          console.log(
            `✅ Password verify: Stored token under active schema '${state.activeSchema}'`,
          );
        }

        // Store all tokens in Redux
        state.schemaTokens = newSchemaTokens;
        console.log(
          '🔑 All schema tokens stored after password:',
          Object.keys(state.schemaTokens),
        );

        // Apply theme for the selected schema
        const schemaData = action.payload.schema_data.find(
          (config: any) => config.schema_name === state.activeSchema,
        );
        console.log('🎨 Applying theme after password verify:', {
          activeSchema: state.activeSchema,
          foundSchemaData: !!schemaData,
          schemaDataFields: schemaData ? Object.keys(schemaData) : [],
          fullSchemaData: schemaData,
        });
        state.activeTheme = createThemeFromSchema(schemaData);
        console.log(
          '🎨 Theme primaryBackground after password:',
          state.activeTheme.primaryBackground,
        );
      } else {
        state.schemaConfigs = [];
        state.activeSchema = 'public';
        state.activeTheme = DEFAULT_APP_THEME;
        state.schemaTokens = {};
      }
      // dispatch(stopLoader())
    });
    builder.addCase(verifyPassword.rejected, (state, action) => {
      // dispatch(stopLoader())
    });

    //login
    builder.addCase(userPasswordResetOtp.pending, (state, action) => {
      // dispatch(startLoader())
    });
    builder.addCase(userPasswordResetOtp.fulfilled, (state, action) => {
      // dispatch(stopLoader())
    });
    builder.addCase(userPasswordResetOtp.rejected, (state, action) => {
      // dispatch(stopLoader())
    });

    //confirm password
    builder.addCase(confirmPassword.pending, (state, action) => {
      // dispatch(startLoader())
    });
    builder.addCase(confirmPassword.fulfilled, (state, action) => {
      // state.token = action.payload?.access_token;
      state.user = action.payload;
      // dispatch(stopLoader())
    });
    builder.addCase(confirmPassword.rejected, (state, action) => {
      // dispatch(stopLoader())
    });

    //accept terms
    builder.addCase(acceptTermsandCondition.pending, (state, action) => {});
    builder.addCase(acceptTermsandCondition.fulfilled, (state, action) => {});
    builder.addCase(acceptTermsandCondition.rejected, (state, action) => {});

    // Handle logoutUser thunk
    builder.addCase(logoutUser.pending, state => {});
    builder.addCase(logoutUser.fulfilled, state => {
      state.token = '';
      state.user = null;
      state.value = false;
      state.fcm = '';
      state.schemaConfigs = [];
      state.activeSchema = 'public';
      state.activeTheme = DEFAULT_APP_THEME; // Reset to default theme
    });
    builder.addCase(logoutUser.rejected, state => {});
  },
});

export const {
  login,
  logout,
  setFcm,
  updateUserField,
  setToken,
  setSchemaConfigs,
  setActiveSchema,
  setActiveTheme,
  setNeedsSchemaSelection,
} = auth.actions;
export default auth.reducer;
