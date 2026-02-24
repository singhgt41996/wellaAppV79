import axios from 'axios';
import {BaseUrl, getDynamicBaseUrl, getDynamicToken} from './api-urls';
import store from '../../redux-store';
import {startLoader, stopLoader} from '../../redux-store/slice/loader';
import showAlert from '../../component/alert';
import {logoutUser} from '../../modules/onboarding/slice/auth.thunk';
import NetworkService from '../network';

export const axiosInstance = axios.create({
  baseURL: BaseUrl, // Initial base URL (will be updated dynamically)
  timeout: 20000, // Set the timeout value (optional)
  responseType: 'json',
  headers: {
    'Content-Type': 'application/json', // Set your desired request headers
  },
});

axiosInstance.interceptors.request.use(
  async config => {
    store.dispatch(startLoader());
    const isConnected = await NetworkService.isConnected();
    if (!isConnected) {
      store.dispatch(stopLoader());
      showAlert({
        title: 'No Internet',
        message: 'Please check your internet connection.',
        cancelBtnText: 'Ok',
      });
      return Promise.reject(new Error('No Internet Connection'));
    }

    const state = store.getState();
    const {schemaConfigs, activeSchema} = state?.AuthSlice || {};
    // Explicitly type schemaConfigs to avoid 'never' type error
    const typedSchemaConfigs: {schema_name?: string; group_code?: string}[] =
      schemaConfigs || [];

    // Debug logging
    console.log('🔍 Interceptor State:', {
      activeSchema,
      schemaConfigsCount: schemaConfigs?.length || 0,
      url: config.url,
    });

    // Only login API should always use default URL
    const isLoginAPI = config.url?.includes('/user/login');

    if (isLoginAPI) {
      // Always use default BaseUrl for login API only
      config.baseURL = BaseUrl;
      console.log('🔐 Login API - Using BaseUrl:', config.baseURL);
    } else {
      // Use dynamic base URL for all other APIs (including verifyOTP)
      const dynamicBaseUrl = getDynamicBaseUrl(state);
      config.baseURL = dynamicBaseUrl;
      // Extract all query params from URL and preserve them
      const urlParts = config.url?.split('?');
      if (urlParts && urlParts.length > 1) {
        // URL already has query params, extract them all and keep them
        config.url = urlParts[0];
        const paramString = urlParts[1];
        const paramPairs = paramString.split('&');
        const extractedParams: any = {};

        paramPairs.forEach((pair: string) => {
          const [key, value] = pair.split('=');
          if (key && value) {
            extractedParams[decodeURIComponent(key)] =
              decodeURIComponent(value);
          }
        });

        // Merge extracted params with existing config.params
        config.params = {
          ...extractedParams,
          ...config.params,
        };

        console.log('📍 Extracted URL params from URL:', paramString);
        console.log('📍 Merged params:', config.params);
      }

      // Ensure program_id is always present if not already in URL
      if (!config.params?.program_id) {
        let program_id = 1; // Default

        // Check request body for program_id
        if (config.data) {
          let bodyData = config.data;
          if (typeof bodyData === 'string') {
            try {
              bodyData = JSON.parse(bodyData);
            } catch (e) {
              // Keep as string if can't parse
            }
          }
          if (bodyData?.program_id) {
            program_id = bodyData.program_id;
            console.log('📍 Got program_id from request body:', program_id);
          }
        }

        // Check Redux store if not found in body
        if (program_id === 1 && state?.AuthSlice?.program_id) {
          program_id = state.AuthSlice.program_id;
          console.log('📍 Got program_id from store:', program_id);
        }

        config.params = {
          ...config.params,
          program_id: program_id,
        };
        console.log('✅ Added program_id to params:', program_id);
      } else {
        console.log(
          '✅ program_id already in params:',
          config.params.program_id,
        );
      }

      // Add group_code param for non-public users if not already present
      if (!config.params?.group_code) {
        if (
          typedSchemaConfigs &&
          typedSchemaConfigs.length > 0 &&
          activeSchema !== 'public'
        ) {
          const activeConfig = typedSchemaConfigs.find(
            cfg => cfg.schema_name === activeSchema,
          );

          if (activeConfig?.group_code) {
            // Add group_code to URL params
            config.params = {
              ...config.params,
              group_code: activeConfig.group_code,
            };
            console.log('✅ Added group_code:', activeConfig.group_code);
          }
        } else {
          console.log('ℹ️ No group_code added (public schema or no configs)');
        }
      } else {
        console.log(
          '✅ group_code already in params:',
          config.params.group_code,
        );
      }
    }

    // Get schema-specific token
    const dynamicToken = getDynamicToken(state);
    console.log('═══════════════════════════════════');
    console.log('🔑 ACCESS TOKEN');
    console.log('═══════════════════════════════════');
    console.log('Schema:', state?.AuthSlice?.activeSchema);
    console.log('Token:', dynamicToken);
    console.log('Full Authorization Header:', `Bearer ${dynamicToken}`);
    console.log('═══════════════════════════════════');
    console.log('� SCHEMA DATA:', state?.AuthSlice?.schemaConfigs);
    console.log('═══════════════════════════════════');
    console.log('�🔐 Using token:', {
      activeSchema: state?.AuthSlice?.activeSchema,
      token: dynamicToken ? '***' : 'NO_TOKEN',
      schemaTokenCount: Object.keys(state?.AuthSlice?.schemaTokens || {})
        .length,
    });

    // Log full URL with params - axios will properly format params with &
    const fullUrl = config.baseURL + config.url;
    const paramsString = config.params
      ? Object.keys(config.params)
          .map(
            key =>
              `${encodeURIComponent(key)}=${encodeURIComponent(
                config.params[key],
              )}`,
          )
          .join('&')
      : '';
    const finalUrl = paramsString ? `${fullUrl}?${paramsString}` : fullUrl;
    console.log('✅ Final API URL:', finalUrl);
    console.log('Params Object:', config.params);

    config.headers['Content-Type'] = 'application/json';
    if (dynamicToken) {
      config.headers['Authorization'] = `Bearer ${dynamicToken}`;
    } else {
      config.headers['Authorization'] = ``;
    }
    return config;
  },
  error => {
    store.dispatch(stopLoader());
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  response => {
    store.dispatch(stopLoader());
    console.log('APIResponse:: ', response.data);
    return response;
  },
  error => {
    console.log('❌ API Error:', error.message);
    console.log('❌ Error URL:', error.config?.url);
    console.log('❌ Error Status:', error.response?.status);
    console.log('❌ Error Response:', error.response?.data);
    console.log('❌ Full Error Object:', {
      url: error.config?.baseURL + error.config?.url,
      method: error.config?.method,
      params: error.config?.params,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
    });

    store.dispatch(stopLoader());
    if (error.code === 'ECONNABORTED') {
      showAlert({
        title: 'Request Timeout',
        message:
          'The request took too long to complete. Please try again later.',
        cancelBtnText: 'Ok',
      });
    } else if (error?.response?.data?.status == 401) {
      store.dispatch(logoutUser());
      showAlert({
        title: 'Access Denied',
        message: 'User is currently logged in on another device.',
        cancelBtnText: 'Ok',
      });
    } else if (
      error?.response?.data?.status == 422 ||
      error?.response?.data?.status == 404 ||
      error?.response?.data?.status == 500 ||
      error?.response?.data?.status == 400
    ) {
      showAlert({
        title: 'Error',
        message: JSON.parse(
          JSON.stringify(error?.response?.data?.data?.message),
        ),
        cancelBtnText: 'Ok',
      });
    }
    return Promise.reject(error);
  },
);
