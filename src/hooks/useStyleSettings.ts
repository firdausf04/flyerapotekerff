import { StyleSettings } from '@/components/StyleEditor';

// Helper to calculate scaled font size
export const getScaledSize = (baseSize: number, scale: number): number => {
  return Math.round(baseSize * (scale / 100));
};

// Helper to get scaled rem value
export const getScaledRem = (baseRem: number, scale: number): string => {
  return `${(baseRem * (scale / 100)).toFixed(2)}rem`;
};

// Helper to get scaled pixel value
export const getScaledPx = (basePx: number, scale: number): string => {
  return `${Math.round(basePx * (scale / 100))}px`;
};

// Create style object for common elements
export const createLayoutStyles = (settings: StyleSettings) => ({
  title: {
    fontSize: getScaledRem(1.5, settings.titleSize), // base: text-2xl = 1.5rem
  },
  titleLg: {
    fontSize: getScaledRem(1.875, settings.titleSize), // base: text-3xl = 1.875rem
  },
  titleXl: {
    fontSize: getScaledRem(2.25, settings.titleSize), // base: text-4xl = 2.25rem
  },
  subtitle: {
    fontSize: getScaledRem(0.875, settings.subtitleSize), // base: text-sm = 0.875rem
  },
  subtitleLg: {
    fontSize: getScaledRem(1, settings.subtitleSize), // base: text-base = 1rem
  },
  tip: {
    fontSize: getScaledRem(1, settings.tipSize), // base: text-base = 1rem
  },
  tipSm: {
    fontSize: getScaledRem(0.875, settings.tipSize), // base: text-sm = 0.875rem
  },
  tipXs: {
    fontSize: getScaledRem(0.75, settings.tipSize), // base: text-xs = 0.75rem
  },
  badge: {
    width: getScaledPx(24, settings.badgeSize), // base: w-6 = 24px
    height: getScaledPx(24, settings.badgeSize),
    fontSize: getScaledRem(0.875, settings.badgeSize),
  },
  badgeLg: {
    width: getScaledPx(32, settings.badgeSize), // base: w-8 = 32px
    height: getScaledPx(32, settings.badgeSize),
    fontSize: getScaledRem(1, settings.badgeSize),
  },
  shape: {
    transform: `scale(${settings.shapeScale / 100})`,
  },
  contentContainer: {
    transform: `scale(${settings.shapeScale / 100})`,
    transformOrigin: 'center center',
  },
});
