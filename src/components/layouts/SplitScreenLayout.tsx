import { LayoutProps, getLayoutStyles, getContrastColor } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const SplitScreenLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  const renderPharmacyLogo = () => {
    if (!showPharmacyLogo) return null;
    if (pharmacyLogo) {
      return (
        <img 
          src={pharmacyLogo} 
          alt="Logo Apotek" 
          className="rounded-2xl object-cover border-2"
          style={{ 
            ...styles.footerIcon,
            borderColor: `${palette.background}30`
          }}
        />
      );
    }
    return (
      <div 
        className="rounded-2xl flex items-center justify-center"
        style={{ 
          backgroundColor: `${palette.background}20`,
          ...styles.footerIcon 
        }}
      >
        💊
      </div>
    );
  };
  
  // Portrait mode - vertical stack with modern design
  if (isPortrait) {
    return (
      <div className="w-full h-full flex flex-col relative overflow-hidden">
        {/* Top section with diagonal cut */}
        <div 
          className="relative h-[38%] flex flex-col justify-end"
          style={{ 
            background: `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`,
            color: getContrastColor(palette.primary),
            padding: '8% 6%',
            paddingTop: '12%',
            clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)'
          }}
        >
          {/* Decorative circles */}
          <div 
            className="absolute top-6 right-6 w-24 h-24 rounded-full opacity-20"
            style={{ backgroundColor: palette.background }}
          />
          <div 
            className="absolute bottom-16 left-6 w-16 h-16 rounded-full opacity-15"
            style={{ backgroundColor: palette.background }}
          />
          
          <div className="relative z-10">
            <div 
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3 text-xs font-bold backdrop-blur-sm"
              style={{ 
                backgroundColor: `${palette.background}25`,
                ...styles.headerText
              }}
            >
              {topic.icon} {headerLabel}
            </div>
            <h1 className="font-extrabold leading-tight mb-2" style={styles.title}>
              {topic.title}
            </h1>
            <p className="opacity-80 font-medium" style={styles.subtitle}>{topic.subtitle}</p>
          </div>
        </div>

        {/* Bottom section */}
        <div 
          className="flex-1 flex flex-col relative"
          style={{ 
            backgroundColor: palette.background, 
            color: palette.text,
            padding: '6%',
            paddingTop: '8%',
            paddingBottom: '14%',
          }}
        >
          {/* Tips with numbered cards */}
          <div className="flex-1 flex flex-col gap-2">
            {topic.tips.map((tip, index) => (
              <div 
                key={index} 
                className="flex-1 flex gap-4 p-3 rounded-2xl items-center"
                style={{ 
                  backgroundColor: `${palette.accent}50`,
                  transform: `scale(${styles.shapeScale})`,
                  transformOrigin: 'center center'
                }}
              >
                <div 
                  className="rounded-xl font-black flex-shrink-0 flex items-center justify-center"
                  style={{ 
                    background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                    color: getContrastColor(palette.primary),
                    boxShadow: `0 4px 16px ${palette.primary}30`,
                    ...styles.badge
                  }}
                >
                  {index + 1}
                </div>
                <p className="leading-snug font-medium" style={styles.tip}>{tip}</p>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div 
            className="mt-4 p-3 rounded-2xl flex items-center justify-between"
            style={{ 
              backgroundColor: `${palette.primary}10`,
              ...styles.footerShape 
            }}
          >
            <div className="flex items-center gap-3">
              {renderPharmacyLogo()}
              <div>
                {showProfession && <p className="opacity-50" style={styles.footerText}>{professionTitle}</p>}
                <p className="font-bold" style={{ color: palette.primary, ...styles.footerTextLg }}>{pharmacistName}</p>
              </div>
            </div>
            <div 
              className="px-4 py-2 rounded-xl font-bold"
              style={{ 
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                color: getContrastColor(palette.primary),
                ...styles.footerText 
              }}
            >
              Tanya ✨
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Square format - modern horizontal layout
  return (
    <div className="w-full h-full flex relative overflow-hidden">
      {/* Left side - gradient with modern shape */}
      <div 
        className="w-[42%] p-6 flex flex-col justify-between relative"
        style={{ 
          background: `linear-gradient(150deg, ${palette.primary} 0%, ${palette.secondary} 100%)`,
          color: getContrastColor(palette.primary),
          clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 100%)',
          ...styles.headerShape 
        }}
      >
        {/* Decorative elements */}
        <div 
          className="absolute top-8 right-12 w-20 h-20 rounded-full opacity-20"
          style={{ backgroundColor: palette.background }}
        />
        
        <div className="relative z-10">
          <div 
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3 backdrop-blur-sm"
            style={{ 
              backgroundColor: `${palette.background}20`,
              ...styles.headerText 
            }}
          >
            {topic.icon}
          </div>
          <h1 className="font-extrabold leading-tight mb-2" style={styles.title}>
            {topic.title}
          </h1>
          <p className="opacity-80" style={styles.subtitle}>{topic.subtitle}</p>
        </div>

        <div className="relative z-10" style={styles.footerShape}>
          {showPharmacyLogo && pharmacyLogo ? (
            <img 
              src={pharmacyLogo} 
              alt="Logo Apotek" 
              className="rounded-2xl object-cover mb-2 border-2"
              style={{ 
                ...styles.footerIcon,
                borderColor: `${palette.background}30`
              }}
            />
          ) : showPharmacyLogo ? (
            <div 
              className="rounded-2xl mb-2 flex items-center justify-center"
              style={{ backgroundColor: `${palette.background}20`, ...styles.footerIcon }}
            >
              💊
            </div>
          ) : null}
          {showProfession && <p className="opacity-60" style={styles.footerText}>{professionTitle}</p>}
          <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
        </div>
      </div>

      {/* Right side - clean content */}
      <div 
        className="flex-1 p-6 pl-10 flex flex-col"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <div 
          className="px-4 py-2 rounded-full font-bold self-start mb-4"
          style={{ 
            backgroundColor: `${palette.primary}10`,
            color: palette.primary,
            ...styles.headerText 
          }}
        >
          💊 {headerLabel}
        </div>

        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index} 
              className="flex-1 flex gap-4 items-center p-3 rounded-2xl"
              style={{ 
                backgroundColor: `${palette.accent}40`,
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'center center'
              }}
            >
              <div 
                className="rounded-xl font-black flex-shrink-0 flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  color: getContrastColor(palette.primary),
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="leading-snug font-medium" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>

        <div 
          className="mt-3 p-3 rounded-2xl text-center"
          style={{ 
            background: `linear-gradient(135deg, ${palette.primary}15, ${palette.secondary}15)`,
            border: `1px solid ${palette.primary}20`
          }}
        >
          <p className="font-bold" style={{ color: palette.primary, ...styles.footerText }}>
            Konsultasikan dengan apoteker ✨
          </p>
        </div>
      </div>
    </div>
  );
};
