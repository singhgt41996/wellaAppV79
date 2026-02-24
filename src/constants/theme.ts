import {useSelector} from 'react-redux';

// ============================================
// STATIC THEME - Fixed Black/White Theme
// Used ONLY for Onboarding Screens (Login, OTP, Password, Terms)
// NEVER CHANGES - Always black/white regardless of schema
// ============================================
export const STATIC_THEME = {
  // === BACKGROUND COLORS ===
  primaryBackground: '#000000', // Main black background
  secondaryBackground: '#FFFFFF', // White content areas
  cardBackground: '#FFFFFF', // Card backgrounds
  lightGray: '#f1f1f1', // Light backgrounds
  white: '#FFFFFF', // Pure white
  black: '#000000', // Pure black

  // === TEXT COLORS ===
  textPrimary: '#000000', // Black text on white backgrounds
  textSecondary: '#FFFFFF', // White text on black backgrounds
  textTertiatry: '#000000BF', // White text on black backgrounds
  textMuted: '#989898', // Gray/muted/secondary text
  textLight: '#E1E1E1', // Light gray text
  textLink: '#4285F4', // Blue link color

  // === BUTTON COLORS ===
  buttonPrimary: '#000000', // Primary button background (black)
  buttonPrimaryText: '#FFFFFF', // Text on primary buttons (white)
  buttonSecondary: '#00000012', // Secondary button background (12% black opacity)
  buttonSecondaryText: '#000000', // Text on secondary buttons (black)
  buttonDisabledOpacity: 0.5, // Opacity for disabled buttons

  // === INPUT/FORM COLORS ===
  inputBorder: '#000000', // Input border (black)
  inputBorderLight: '#DEDEDE', // Light gray border
  inputBackground: '#FFFFFF', // Input background (white)
  inputText: '#000000', // Input text color (black)
  borderColor: '#DEDEDE', // General borders/dividers

  // === STATUS/ALERT COLORS ===
  errorColor: '#DC0019', // Error messages (red)
  successColor: '#0D7C47', // Success messages (green)
  warningColor: '#f39c12', // Warning messages (orange)
  dangerColor: '#DC0019', // Danger/critical (red)
  infoColor: '#3498db', // Info messages (blue)

  // === UI ELEMENT COLORS (Onboarding-specific) ===
  dotIndicatorActive: '#000000', // Active carousel dot (black)
  dotIndicatorInactive: '#00000012', // Inactive carousel dots (12% black)
  checkboxBorder: '#000000', // Checkbox border (black)
  checkboxActive: '#000000', // Selected checkbox background (black)
  checkboxInactive: '#FFFFFF', // Unselected checkbox background (white)
  accentColor: '#000000', // General accent color (black)

  // === STATUS BAR ===
  statusBarDark: '#000000', // Black status bar
  statusBarLight: '#FFFFFF', // White status bar
  statusBarStyleDark: 'light-content' as const, // Status bar style for dark bg
  statusBarStyleLight: 'dark-content' as const, // Status bar style for light bg

  // === BRANDING (Static - won't change) ===
  appName: 'Wella Plus',
  baseUrl: 'https://appapi.wellaplus.bigcityvoucher.co.in/v1',
};

// ============================================
// DEFAULT APP THEME - App Screens Default Colors
// Used for App Module screens (Dashboard, Profile, Rewards, etc.)
// - Extends STATIC_THEME (black/white base)
// - Adds app-specific fields (tier colors, shadows, dark backgrounds)
// - Used as fallback when no API schema_data available (public schema)
// - Used as BASE for dynamic themes (API overrides colors but keeps tier colors)
// ============================================
export const DEFAULT_APP_THEME = {
  ...STATIC_THEME, // Inherit black/white base colors

  // === APP-SPECIFIC BACKGROUNDS ===
  tertiaryBackground: '#f1f1f1', // Light page backgrounds
  quaternaryBackground: '#F7F7FA', // Very light backgrounds (Salon/Outlet lists)
  darkBackground: '#2D2D2D', // Dark gray (lightDark) - badges, points wrapper
  darkBackgroundAlt: '#323232', // Darker variant (membership tier wrapper)
  darkBackgroundDeep: '#1F2123', // Very dark (individual tier cards)
  modalOverlay: 'rgba(179, 179, 179, 0.8)', // Modal overlays

  // === APP-SPECIFIC TEXT COLORS ===
  textPlaceholder: '#A1A1A1', // Placeholder text

  // === TIER/MEMBERSHIP COLORS (App-only) ===
  tierBronze: '#FFA17D', // Tier 1
  tierSilver: '#C6C9CF', // Tier 2 & 4
  tierGold: '#D99E3B', // Tier 3 - PRIMARY ACCENT
  tierSuccess: '#30D668', // Tier update success

  // === ACCENT COLORS (App-only) ===
  accentPrimary: '#D99E3B', // Main accent (gold - matches tierGold)
  accentYellow: '#FFC72C', // Selected tabs
  accentTeal: '#07B7B0', // Membership active
  accentGray: '#D0D7DF', // Inactive states
  accentBrown: '#D0AB5B', // Light brown accent
  accentGreen: '#00A752', // Special buttons (PAN card)

  // === ADDITIONAL COLORS ===
  lightDark: '#2D2D2D', // Dark gray (same as darkBackground)
  light: '#f1f1f1', // Light gray
  dark: '#E1E1E1', // Medium gray
  lightBrown: '#D0AB5B', // Light brown
  textDark: '#989898', // Dark gray text

  // === STATUS COLORS ===
  error: '#DC0019', // Error/danger messages
  success: '#0D7C47', // Success messages
  danger: '#DC0019', // Danger state
  warning: '#f39c12', // Warning messages
  errorText: '#DC0019', // Error text (same as error)

  // === SHADOW/EFFECTS ===
  shadowLight: 'rgba(217, 217, 217, 0.25)', // Light shadow
  shadowDark: '#000', // Dark shadow

  // === INPUT COLORS (Additional) ===
  inputBorderLight2: '#ccc', // Alternative light border (ledger components)

  // Override branding with app-specific values
  appName: 'Wella Plus',
  baseUrl: 'https://appapi.wellaplus.bigcityvoucher.co.in/v1',
  appLogo: undefined, // Will be populated from API
};

// ============================================
// SCHEMA-SPECIFIC THEME OVERRIDES
// Maps backend's minimal schema_data to theme overrides
// ============================================

/**
 * Creates a theme by merging backend schema data with DEFAULT_APP_THEME
 * Backend sends: { schema_name, group_code, background_color, text_color, icon_color, app_logo, staging_url }
 */
/**
 * Creates a complete theme by mapping backend schema data (20 fields)
 * to the full DEFAULT_APP_THEME structure (70+ fields)
 *
 * Backend API Format (camelCase):
 * - primaryBackground, secondaryBackground, tertiaryBackground
 * - textPrimary, textSecondary
 * - buttonPrimary, buttonPrimaryText, buttonSecondary, buttonSecondaryText
 * - borderColor, checkboxBorder, checkboxActive
 * - errorColor, successColor, warningColor
 * - statusBarPrimaryColor, statusBarSecondaryColor, statusBarTextColor
 * - modalOverlay, app_logo, baseUrl
 */

/**
 * Helper to check if a value is empty (null, undefined, empty string, or whitespace)
 * Returns the value if valid, otherwise returns the fallback
 */
const getValidValue = (value: any, fallback: any) => {
  // Check if value is null, undefined, or empty/whitespace string
  if (
    value === null ||
    value === undefined ||
    (typeof value === 'string' && value.trim() === '')
  ) {
    return fallback;
  }
  return value;
};

export const createThemeFromSchema = (schemaData: any) => {
  if (!schemaData) {
    console.log('WARNING createThemeFromSchema: No schema data provided');
    return DEFAULT_APP_THEME;
  }

  // DEBUG: Log received schema data
  console.log('DEBUG createThemeFromSchema - Received schema data:', {
    schema_name: schemaData.schema_name,
    availableFields: Object.keys(schemaData),
    fullData: schemaData,
  });

  // Extract and validate schema fields with fallbacks to defaults
  // Using getValidValue to handle null, undefined, and empty strings
  const schema_name = schemaData.schema_name;
  const group_code = schemaData.group_code;

  const primaryBackground = getValidValue(
    schemaData.primaryBackground,
    DEFAULT_APP_THEME.primaryBackground,
  );
  const secondaryBackground = getValidValue(
    schemaData.secondaryBackground,
    DEFAULT_APP_THEME.secondaryBackground,
  );
  const tertiaryBackground = getValidValue(
    schemaData.tertiaryBackground,
    DEFAULT_APP_THEME.tertiaryBackground,
  );
  const textPrimary = getValidValue(
    schemaData.textPrimary,
    DEFAULT_APP_THEME.textPrimary,
  );
  const textSecondary = getValidValue(
    schemaData.textSecondary,
    DEFAULT_APP_THEME.textSecondary,
  );
  const buttonPrimary = getValidValue(
    schemaData.buttonPrimary,
    DEFAULT_APP_THEME.buttonPrimary,
  );
  const buttonPrimaryText = getValidValue(
    schemaData.buttonPrimaryText,
    DEFAULT_APP_THEME.buttonPrimaryText,
  );
  const buttonSecondary = getValidValue(
    schemaData.buttonSecondary,
    DEFAULT_APP_THEME.buttonSecondary,
  );
  const buttonSecondaryText = getValidValue(
    schemaData.buttonSecondaryText,
    DEFAULT_APP_THEME.buttonSecondaryText,
  );
  const borderColor = getValidValue(
    schemaData.borderColor,
    primaryBackground, // Default to brand color if not provided
  );
  const checkboxBorder = getValidValue(
    schemaData.checkboxBorder,
    primaryBackground, // Default to brand color if not provided
  );
  const checkboxActive = getValidValue(
    schemaData.checkboxActive,
    primaryBackground, // Default to brand color if not provided
  );
  const errorColor = getValidValue(
    schemaData.errorColor,
    DEFAULT_APP_THEME.errorColor,
  );
  const successColor = getValidValue(
    schemaData.successColor,
    DEFAULT_APP_THEME.successColor,
  );
  const warningColor = getValidValue(
    schemaData.warningColor,
    DEFAULT_APP_THEME.warningColor,
  );
  const statusBarPrimaryColor = getValidValue(
    schemaData.statusBarPrimaryColor,
    DEFAULT_APP_THEME.statusBarDark,
  );
  const statusBarSecondaryColor = getValidValue(
    schemaData.statusBarSecondaryColor,
    DEFAULT_APP_THEME.statusBarLight,
  );
  const statusBarTextColor = getValidValue(
    schemaData.statusBarTextColor,
    DEFAULT_APP_THEME.statusBarStyleDark,
  );
  const modalOverlay = getValidValue(
    schemaData.modalOverlay,
    DEFAULT_APP_THEME.modalOverlay,
  );
  const baseUrl = getValidValue(schemaData.baseUrl, DEFAULT_APP_THEME.baseUrl);
  const app_logo = getValidValue(
    schemaData.app_logo,
    DEFAULT_APP_THEME.appLogo,
  );
  const icon_color = schemaData.icon_color; // Extra field from backend (not used yet)
  const staging_url = schemaData.staging_url; // Extra field from backend (not used)

  // Smart validation: If buttonPrimaryText matches buttonPrimary (invisible text!), use white
  const safeButtonPrimaryText =
    buttonPrimaryText === buttonPrimary ? '#FFFFFF' : buttonPrimaryText;

  // DEBUG: Log extracted values
  console.log('DEBUG Extracted theme values:', {
    primaryBackground,
    secondaryBackground,
    textPrimary,
    buttonPrimary,
    buttonPrimaryText,
    safeButtonPrimaryText,
    baseUrl,
    borderColor,
    checkboxBorder,
    emptyFieldsDetected: {
      primaryBackground:
        schemaData.primaryBackground === null ||
        schemaData.primaryBackground === '',
      textPrimary:
        schemaData.textPrimary === null || schemaData.textPrimary === '',
      baseUrl: schemaData.baseUrl === null || schemaData.baseUrl === '',
    },
  });

  // Create complete theme by mapping backend fields to full structure
  return {
    ...DEFAULT_APP_THEME,

    // === BACKGROUNDS ===
    primaryBackground, // Main brand color
    secondaryBackground, // Cards/content
    cardBackground: secondaryBackground, // Use same as secondaryBackground
    lightGray: tertiaryBackground, // Light backgrounds
    tertiaryBackground, // Page backgrounds
    quaternaryBackground: tertiaryBackground, // Very light backgrounds

    // Dark backgrounds remain static (not customizable)
    // darkBackground, darkBackgroundAlt, darkBackgroundDeep stay from DEFAULT_APP_THEME

    // === TEXT ===
    textPrimary, // Main text
    textSecondary, // Text on dark backgrounds
    textLink: primaryBackground, // Links use brand color
    inputText: textPrimary, // Input text matches primary text

    // Muted/light text remains static
    // textMuted, textLight, textPlaceholder stay from DEFAULT_APP_THEME

    // === BUTTONS ===
    buttonPrimary, // Primary button background
    buttonPrimaryText: safeButtonPrimaryText, // Primary button text (auto-corrected if same as bg)
    buttonSecondary, // Secondary button background
    buttonSecondaryText, // Secondary button text
    accentColor: primaryBackground, // Accent uses brand color

    // === INPUTS & BORDERS ===
    inputBorder: primaryBackground, // Input border uses brand color
    inputBorderLight: borderColor, // Light border
    inputBorderLight2: borderColor, // Alternative light border
    borderColor, // General borders

    // === CHECKBOX ===
    checkboxBorder, // Checkbox border
    checkboxActive, // Checked state
    checkboxInactive: secondaryBackground, // Unchecked uses secondary bg

    // === STATUS COLORS ===
    errorColor,
    successColor,
    warningColor,
    dangerColor: errorColor, // Danger = error
    error: errorColor, // Alternative error key
    success: successColor, // Alternative success key
    danger: errorColor, // Alternative danger key
    warning: warningColor, // Alternative warning key
    errorText: errorColor, // Error text color

    // === DOT INDICATORS (Carousel) ===
    dotIndicatorActive: primaryBackground, // Active dot uses brand color
    dotIndicatorInactive: `${primaryBackground}12`, // 12% opacity

    // === STATUS BAR ===
    statusBarDark: statusBarPrimaryColor, // Primary status bar color
    statusBarLight: statusBarSecondaryColor, // Secondary status bar color
    statusBarStyleDark: statusBarTextColor as any, // Status bar text style
    statusBarStyleLight: (statusBarTextColor === 'light-content'
      ? 'dark-content'
      : 'light-content') as any, // Opposite

    // === BRANDING ===
    appName: schema_name || DEFAULT_APP_THEME.appName, // App display name from schema
    baseUrl, // API base URL
    appLogo: app_logo, // Logo URL

    // Schema info
    schema_name,
    group_code,

    // === STATIC COLORS (NOT CUSTOMIZABLE) ===
    // These remain from DEFAULT_APP_THEME:
    // - Tier colors (accentPrimary, accentYellow, accentTeal, accentGray, accentBrown, accentGreen)
    // - Dark backgrounds (darkBackground, darkBackgroundAlt, darkBackgroundDeep)
    // - Muted text (textMuted, textLight, textPlaceholder, textDark)
    // - Shadows (shadowLight, shadowDark)
    // - Additional colors (light, dark, lightDark, lightBrown, white)
    // - Info color (infoColor)
  };
};

// ============================================
// DYNAMIC THEME - Interface for API Response
// Schema data format for backend API
// SIMPLIFIED - Only essential customizable fields (17 total)
// Send this format to backend team
// ============================================
export interface DynamicTheme {
  // === SCHEMA INFO ===
  schema_name: string; // e.g., "public", "wp_naturals"
  group_code: string; // e.g., "WELLA", "NATURALS"

  // === BACKGROUND COLORS ===
  primaryBackground: string; // Default: "#000000" - Main brand color
  secondaryBackground: string; // Default: "#FFFFFF" - Cards/content
  tertiaryBackground: string; // Default: "#f1f1f1" - Page backgrounds

  // === TEXT COLORS ===
  textPrimary: string; // Default: "#000000" - Main text
  textSecondary: string; // Default: "#FFFFFF" - Text on dark backgrounds

  // === BUTTON COLORS ===
  buttonPrimary: string; // Default: "#000000" - Primary button
  buttonPrimaryText: string; // Default: "#FFFFFF" - Button text

  // === BORDER & CHECKBOX ===
  borderColor: string; // Default: "#DEDEDE" - Borders/dividers
  checkboxBorder: string; // Default: "#000000" - Checkbox border
  checkboxActive: string; // Default: "#000000" - Checked state

  // === STATUS COLORS ===
  errorColor: string; // Default: "#DC0019" - Errors
  successColor: string; // Default: "#0D7C47" - Success
  warningColor: string; // Default: "#f39c12" - Warnings

  // === MODAL & STATUS BAR ===
  modalOverlay: string; // Default: "rgba(0,0,0,0.8)"
  statusBarColor: string; // Default: "#000000"
  statusBarStyle: 'light-content' | 'dark-content'; // Default: "light-content"

  // === BRANDING ===
  appName: string; // Default: "Wella Plus"
  baseUrl: string; // Backend API URL
  appLogo?: string; // Optional - Logo URL
}

// ============================================
// THEME HOOKS
// ============================================

/**
 * Hook for ONBOARDING screens
 * Always returns static theme colors (never changes)
 */
export const useOnboardingTheme = () => {
  return STATIC_THEME;
};

/**
 * Hook for APP MODULE screens ONLY
 * DO NOT USE in onboarding screens - they use STATIC_THEME
 * Returns dynamic theme from Redux (computed when schema changes)
 * Falls back to DEFAULT_APP_THEME if not logged in or public schema
 */
export const useAppTheme = (): typeof DEFAULT_APP_THEME => {
  const {activeTheme, token, activeSchema} = useSelector(
    (state: any) => state.AuthSlice || {},
  );

  // If not logged in, return default app theme
  if (!token) {
    console.log('WARNING useAppTheme: No token, returning DEFAULT_APP_THEME');
    return DEFAULT_APP_THEME;
  }

  // Return stored theme (computed when schema was selected/changed)
  const finalTheme = activeTheme || DEFAULT_APP_THEME;
  return finalTheme;
};

/**DEPRECATED: Use useAppTheme() instead for app screens
 * Legacy hook - kept for backward compatibility
 *
 * For NEW code:
 * - Onboarding screens: Import STATIC_THEME directly
 * - App screens: Use useAppTheme() hook
 *
 * @param forceStatic - Force static theme (for onboarding screens)
 */
export const useTheme = (
  forceStatic = false,
): typeof STATIC_THEME | typeof DEFAULT_APP_THEME => {
  const {activeTheme, token} = useSelector(
    (state: any) => state.AuthSlice || {},
  );

  // Onboarding screens always use STATIC_THEME (never change
  // Force static (onboarding screens)
  if (forceStatic) {
    return STATIC_THEME;
  }

  // Not logged in - use default app theme
  if (!token) {
    return DEFAULT_APP_THEME;
  }

  // Return stored theme (computed when schema was selected/changed)
  return activeTheme || DEFAULT_APP_THEME;
};

// ============================================
// TYPE EXPORTS
// ============================================
export type Theme = typeof STATIC_THEME;
export type AppTheme = typeof DEFAULT_APP_THEME;
export type ThemeColors =
  | typeof STATIC_THEME
  | typeof DEFAULT_APP_THEME
  | DynamicTheme;
