import {DEFAULT_APP_THEME} from '../../../constants/theme';

export const setFcmAction = (state: any, action: any) => {
  state.fcm = action.payload;
};

export const setTokenAction = (state: any, action: any) => {
  console.log('actionpayload::::', action.payload);
  state.token = action.payload;
};

export const loginAction = (state: any) => {
  state.value = true;
};

export const logoutAction = (state: any) => {
  state.token = '';
  state.user = null;
  state.value = false;
  state.schemaConfigs = [];
  state.activeSchema = 'public';
  state.activeTheme = DEFAULT_APP_THEME;
  state.needsSchemaSelection = false;
  state.userSchemas = [];
  state.schemaTokens = {};
  console.log('🔓 Logout - Reset to public schema and cleared all tokens');
};
