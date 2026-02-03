import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const SplitScreenLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  const renderPharmacyLogo = () => {
    if (!showPharmacyLogo) return null;
    if (pharmacyLogo) {
      return (
        <img 
          src={pharmacyLogo} 
          alt="Logo Apotek" 
          className="rounded-full object-cover"
          style={{ ...styles.footerIcon }}
        />
      );
    }
    return (
      <div 
        className="rounded-full flex items-center justify-center"
        style={{ backgroundColor: `${palette.primary}20`, ...styles.footerIcon }}
      >
        💊
      </div>
    );
  };
  
  // For portrait mode, stack vertically instead of side by side
  if (styles.isPortrait) {
    return (
      <div className="w-full h-full flex flex-col">
        {/* Top section */}
        <div 
          className="h-2/5 flex flex-col justify-between"
          style={{ 
            backgroundColor: palette.primary, 
            color: palette.background,
            padding: '8% 6%',
          paddingTop: '10%',
          ...styles.headerShape
        }}
      >
          <div>
            <div style={styles.headerIcon}>{topic.icon}</div>
            <h1 className="font-bold leading-tight mb-2" style={styles.title}>
              {topic.title}
            </h1>
            <p className="opacity-80" style={styles.subtitle}>{topic.subtitle}</p>
          </div>
        </div>

        {/* Bottom section */}
        <div 
          className="h-3/5 flex flex-col"
          style={{ 
            backgroundColor: palette.background, 
            color: palette.text,
            padding: '6%',
            paddingBottom: '14%',
          }}
        >
          <div 
            className="px-3 py-1 rounded-full text-xs font-semibold self-start mb-3"
            style={{ backgroundColor: palette.accent, color: palette.primary }}
          >
            {headerLabel}
          </div>

          <div className="flex-1 flex flex-col gap-2">
            {topic.tips.map((tip, index) => (
              <div key={index} className="flex-1 flex gap-3">
                <div 
                  className="rounded-full font-bold flex-shrink-0 flex items-center justify-center"
                  style={{ 
                    backgroundColor: palette.accent, 
                    color: palette.primary,
                    ...styles.badge
                  }}
                >
                  {index + 1}
                </div>
                <p className="leading-snug" style={styles.tip}>{tip}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between" style={styles.footerShape}>
            <div className="flex items-center gap-2">
              {renderPharmacyLogo()}
              <div>
                {showProfession && <p style={{ opacity: 0.6, ...styles.footerText }}>{professionTitle}</p>}
                <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
              </div>
            </div>
            <div 
              className="p-2 rounded-lg text-center"
              style={{ backgroundColor: palette.accent }}
            >
              <p style={{ color: palette.primary, ...styles.footerText }}>
                Konsultasikan ✨
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Square format - original horizontal layout
  return (
    <div className="w-full h-full flex">
      {/* Left side */}
      <div 
        className="w-2/5 p-5 flex flex-col justify-between"
        style={{ backgroundColor: palette.primary, color: palette.background, ...styles.headerShape }}
      >
        <div>
          <div style={styles.headerIcon}>{topic.icon}</div>
          <h1 className="font-bold leading-tight mb-2" style={styles.title}>
            {topic.title}
          </h1>
          <p className="opacity-80" style={styles.subtitle}>{topic.subtitle}</p>
        </div>

        <div style={styles.footerShape}>
          {showPharmacyLogo && pharmacyLogo ? (
            <img 
              src={pharmacyLogo} 
              alt="Logo Apotek" 
              className="rounded-full object-cover mb-2"
              style={{ ...styles.footerIcon }}
            />
          ) : showPharmacyLogo ? (
            <div 
              className="rounded-full mb-2 flex items-center justify-center"
              style={{ backgroundColor: `${palette.background}20`, ...styles.footerIcon }}
            >
              💊
            </div>
          ) : null}
          {showProfession && <p style={{ opacity: 0.6, ...styles.footerText }}>{professionTitle}</p>}
          <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
        </div>
      </div>

      {/* Right side */}
      <div 
        className="w-3/5 p-5 flex flex-col"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <div 
          className="px-3 py-1 rounded-full text-xs font-semibold self-start mb-3"
          style={{ backgroundColor: palette.accent, color: palette.primary }}
        >
          {headerLabel}
        </div>

        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex-1 flex gap-3">
              <div 
                className="rounded-full font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.accent, 
                  color: palette.primary,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="leading-snug" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>

        <div 
          className="mt-3 p-2 rounded-lg text-center"
          style={{ backgroundColor: palette.accent }}
        >
          <p className="text-sm" style={{ color: palette.primary }}>
            Konsultasikan dengan apoteker ✨
          </p>
        </div>
      </div>
    </div>
  );
};
