export const BaseUrl = 'https://appapi.wellaplus.bigcityvoucher.co.in/v1';

// production
// export const BaseUrl = 'https://www.appapi.w-plus.bigcitydays.in/v1';

/**
 * Get dynamic token based on active schema
 * Returns schema-specific token from schemaTokens, or default token
 */
export const getDynamicToken = (state: any): string => {
  const {schemaTokens, activeSchema, token} = state?.AuthSlice || {};

  console.log('🔑 getDynamicToken called:', {
    activeSchema,
    hasSchemaTokens: !!schemaTokens,
    availableSchemas: schemaTokens ? Object.keys(schemaTokens) : [],
    fullSchemaTokens: schemaTokens, // Show full object to debug
  });

  // If no schema tokens, use default token
  if (!schemaTokens || Object.keys(schemaTokens).length === 0) {
    console.log('ℹ️ No schema tokens - using default token');
    return token || '';
  }

  // Get token for active schema
  const schemaToken = schemaTokens[activeSchema];

  if (schemaToken) {
    console.log(`✅ Using token for schema: ${activeSchema}`);
    return schemaToken;
  }

  // If schema-specific token not found, try to use public token or first available token
  // This handles cases where backend doesn't provide schema-specific tokens
  const publicToken = schemaTokens['public'];
  if (publicToken) {
    console.log(
      `⚠️ No token found for schema ${activeSchema} - using public token (should work for all schemas)`,
    );
    return publicToken;
  }

  // As last resort, use first available token in schemaTokens
  const firstAvailableToken = Object.values(schemaTokens)[0] as string;
  if (firstAvailableToken) {
    console.log(
      `⚠️ Using first available token from schemaTokens for schema ${activeSchema}`,
    );
    return firstAvailableToken;
  }

  console.log('⚠️ No tokens found in schemaTokens - using default token');
  return token || '';
};

/**
 * Get dynamic base URL based on active schema
 * Returns schema's baseUrl if available, otherwise default BaseUrl
 * Ensures /v1 is appended to baseUrl
 *
 * Always use getDynamicToken() for the corresponding token!
 */
export const getDynamicBaseUrl = (state: any): string => {
  const {schemaConfigs, activeSchema} = state?.AuthSlice || {};

  console.log('🌐 getDynamicBaseUrl called:', {
    activeSchema,
    schemaConfigsCount: schemaConfigs?.length || 0,
    schemas: schemaConfigs?.map((s: any) => s.schema_name) || [],
  });

  // If no schema configs, use default
  if (!schemaConfigs || schemaConfigs.length === 0) {
    console.log('⚠️ No schema configs - using BaseUrl:', BaseUrl);
    return BaseUrl;
  }

  // Find active schema config
  const activeConfig = schemaConfigs.find(
    (config: any) => config.schema_name === activeSchema,
  );

  console.log('🔎 Active config found:', activeConfig ? 'Yes' : 'No', {
    schema_name: activeConfig?.schema_name,
    baseUrl: activeConfig?.baseUrl,
  });

  // Return baseUrl with /v1 appended if exists, otherwise default
  if (activeConfig?.baseUrl) {
    const url = activeConfig.baseUrl;
    // Add /v1 if not already present
    const finalUrl = url.endsWith('/v1') ? url : `${url}/v1`;
    console.log('✅ Using schema baseUrl:', finalUrl);
    return finalUrl;
  }

  console.log('⚠️ No baseUrl in active config - using BaseUrl:', BaseUrl);
  return BaseUrl;
};

export const ApiUrl = {
  login: '/user/login',
  verifyotp: '/user/verifyotp',
  verifyPassword: '/user/verifypassword',
  setPassword: '/user/set-password',
  acceptTerms: '/user/postfirstuserdata',
  dashboard: '/user/userdashboard',
  salonList: '/enrollment/enrollmentdashboard',
  dynamicRoleFields: '/enrollment/list-role-fields',
  panValidate: '/enrollment/verify-pancard',
  sendEnrollmentOtp: '/enrollment/sendotp',
  verifyEnrollmentOtp: '/enrollment/verifyotp?program_id=1',
  enrollSalon: '/users/enrolluser?program_id=1',
  faq: '/user/get-faq?program_id=1',
  termsCondition: '/user/getcontents',
  userProfile: '/user/myprofile?program_id=1',
  getAppInfo: '/user/get-app-info',
  brandZone: '/users/getbrandzone',
  membership: '/users/gettiers?program_id=1&role_id=11',
  helpdeskReason: '/helpdesk/ticket-reasons?program_id=1',
  createTicket: '/helpdesk/take-client-inquire?program_id=1',
  listTicket: '/helpdesk/get-client-inquire',
  replyTicket: '/helpdesk/take-replies?program_id=1',
  ledger: '/loyalty/user-points-summary',
  cityData: '/user/getcitylistbystate',
  getStateList: '/user/getstatelist',
  profileUpload: '/users/update-profile-image',
  scheme: '/loyalty/schemes',
  // loyalty/list-scheme?scheme_config_id=1&program_id=1 - Scheme details

  // rewards
  rewardsCategoryList: '/product/list-product-cats',
  getProductsOnFilter: '/product/list-product',
  getRewardDenaminations: '/reward/productdetails?program_id=',
  savecartRewards: '/rewards/savecart',
  getCartDetails: '/rewards/list-cart',
  deleteProductInCart: '/rewards/deletecartbyprod',
  getAddressList: '/reward/get-shipping-address-by-user',
  addAddress: '/rewards/addshippingaddress',
  checkout: '/rewards/orders',
  rewardsHistory: '/rewards/redemption-summary',
  offerDetails: '/rewards/orderoffercode',
  sendRewardOtp: '/reward/send-otp',
  verifyRewardOtp: '/reward/validate-otp',

  rewardOrderVoucherDetails: '/reward/getorderoffercode?program_id=',
  rewardsSubCategory: '/reward/sub-categories?category_id=',
  getAddress: '/rewards/getuseraddress',
  rewardsCategory: '/reward/categories?rewardtype=',
  updateShippingAddress: '/reward/update-shipping-address',
  notification: '/notification/getnotification?program_id=1',

  // wp naturals
  salonChainList: 'loyalty/salon-purchase-history',
  trackSalonsPurchase: 'loyalty/user-purchase-history',
};
