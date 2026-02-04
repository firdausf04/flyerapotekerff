import { Topic, Palette, OutputFormatType } from '@/data/flyerData';
import { StyleSettings, defaultStyleSettings } from '@/components/StyleEditor';

// Helper function to get contrasting text color based on background
export const getContrastColor = (hexColor: string): string => {
  // Remove # if present
  const hex = hexColor.replace('#', '');
  
  // Parse RGB values
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  // Return white for dark backgrounds, dark for light backgrounds
  return luminance > 0.5 ? '#1a1a1a' : '#ffffff';
};

export interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
  headerLabel?: string;
  pharmacyLogo?: string | null;
  showPharmacyLogo?: boolean;
  professionTitle?: string;
  showProfession?: boolean;
  styleSettings?: StyleSettings;
  format?: OutputFormatType;
  // Second column customization for dual-column layouts
  secondColumnTitle?: string;
  secondColumnSubtitle?: string;
}

export const getLayoutStyles = (settings: StyleSettings = defaultStyleSettings, format: 'instagram-feed' | 'tiktok-story' = 'instagram-feed') => {
  const isPortrait = format === 'tiktok-story';
  // Scale factor for portrait to use vertical space better
  const portraitScale = isPortrait ? 1.1 : 1;
  
  return {
    title: {
      fontSize: `${(1.5 * settings.titleSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    titleLg: {
      fontSize: `${(1.875 * settings.titleSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    titleXl: {
      fontSize: `${(2.25 * settings.titleSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    subtitle: {
      fontSize: `${(0.875 * settings.subtitleSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    subtitleLg: {
      fontSize: `${(1 * settings.subtitleSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    tip: {
      fontSize: `${(1 * settings.tipSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    tipSm: {
      fontSize: `${(0.875 * settings.tipSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    tipXs: {
      fontSize: `${(0.75 * settings.tipSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    badge: {
      width: `${Math.round(24 * settings.badgeSize / 100)}px`,
      height: `${Math.round(24 * settings.badgeSize / 100)}px`,
      fontSize: `${(0.875 * settings.badgeSize / 100).toFixed(2)}rem`,
    },
    badgeLg: {
      width: `${Math.round(32 * settings.badgeSize / 100)}px`,
      height: `${Math.round(32 * settings.badgeSize / 100)}px`,
      fontSize: `${(1 * settings.badgeSize / 100).toFixed(2)}rem`,
    },
    shapeScale: settings.shapeScale / 100,
    isPortrait,
    // Safe area padding for portrait mode (in percentage for responsiveness)
    safeAreaTop: isPortrait ? '4%' : '0',
    safeAreaBottom: isPortrait ? '8%' : '0',
    // Header styles (logo/icon area)
    headerIcon: {
      fontSize: `${(2 * settings.headerFontSize / 100 * portraitScale).toFixed(2)}rem`,
      transform: `scale(${settings.headerShapeScale / 100})`,
    },
    headerText: {
      fontSize: `${(0.875 * settings.headerFontSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    headerShape: {
      transform: `scale(${settings.headerShapeScale / 100})`,
    },
    // Footer styles (pharmacist name area)
    footerText: {
      fontSize: `${(0.875 * settings.footerFontSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    footerTextLg: {
      fontSize: `${(1 * settings.footerFontSize / 100 * portraitScale).toFixed(2)}rem`,
    },
    footerShape: {
      transform: `scale(${settings.footerShapeScale / 100})`,
    },
    footerIcon: {
      width: `${Math.round(32 * settings.footerShapeScale / 100)}px`,
      height: `${Math.round(32 * settings.footerShapeScale / 100)}px`,
      fontSize: `${(1 * settings.footerFontSize / 100).toFixed(2)}rem`,
    },
  };
};
