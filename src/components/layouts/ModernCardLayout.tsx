import { LayoutProps, getLayoutStyles, getContrastColor } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ModernCardLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${palette.primary} 0%, ${palette.secondary} 100%)`,
        color: palette.text,
        padding: isPortrait ? '6% 5%' : '4%',
        paddingTop: isPortrait ? '10%' : '4%',
        paddingBottom: isPortrait ? '14%' : '4%',
      }}
    >
      {/* Decorative elements */}
      <div 
        className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-20"
        style={{ 
          background: `radial-gradient(circle, ${palette.background} 0%, transparent 70%)`,
          transform: 'translate(30%, -30%)'
        }}
      />
      <div 
        className="absolute bottom-0 left-0 w-40 h-40 rounded-full opacity-15"
        style={{ 
          background: `radial-gradient(circle, ${palette.background} 0%, transparent 70%)`,
          transform: 'translate(-30%, 30%)'
        }}
      />

      {/* Main Card with glassmorphism */}
      <div 
        className="relative z-10 flex-1 rounded-3xl p-5 flex flex-col backdrop-blur-xl border"
        style={{ 
          backgroundColor: `${palette.background}F5`,
          borderColor: `${palette.background}50`,
          boxShadow: `0 25px 50px -12px ${palette.text}30`
        }}
      >
        {/* Header badge */}
        <div 
          className="self-start px-3 py-1.5 rounded-full font-bold mb-3"
          style={{ 
            background: `linear-gradient(135deg, ${palette.primary}20, ${palette.secondary}20)`,
            color: palette.primary,
            ...styles.headerText
          }}
        >
          ✨ {headerLabel}
        </div>

        {/* Icon & Title */}
        <div className="flex items-start gap-4 mb-4" style={styles.headerShape}>
          <div 
            className="rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ 
              background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
              boxShadow: `0 8px 24px ${palette.primary}30`,
              ...styles.headerIcon 
            }}
          >
            {topic.icon}
          </div>
          <div className="flex-1">
            <h1 
              className="font-extrabold leading-tight"
              style={{ color: palette.primary, fontSize: styles.title.fontSize }}
            >
              {topic.title}
            </h1>
            <p className="opacity-60 mt-1" style={styles.subtitle}>{topic.subtitle}</p>
          </div>
        </div>

        {/* Tips with modern styling */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-center gap-3 p-3 rounded-2xl transition-all"
              style={{ 
                backgroundColor: `${palette.accent}60`,
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'center center'
              }}
            >
              <div 
                className="rounded-xl font-black flex-shrink-0 flex items-center justify-center"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  color: getContrastColor(palette.primary),
                  boxShadow: `0 4px 12px ${palette.primary}30`,
                  width: styles.badge.width,
                  height: styles.badge.height,
                  fontSize: styles.tipXs.fontSize
                }}
              >
                ✓
              </div>
              <p className="leading-snug font-medium" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-4 flex items-center justify-between" style={styles.footerShape}>
        <div className="flex items-center gap-3">
          <div 
            className="rounded-2xl flex items-center justify-center border-2"
            style={{ 
              backgroundColor: `${palette.background}90`,
              borderColor: `${palette.background}50`,
              ...styles.footerIcon
            }}
          >
            💊
          </div>
          <div style={{ color: getContrastColor(palette.primary) }}>
            <p className="opacity-70" style={styles.footerText}>Informasi dari</p>
            <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-4 py-2 rounded-2xl font-bold backdrop-blur-sm"
          style={{ 
            backgroundColor: `${palette.background}90`,
            color: palette.primary,
            ...styles.footerText 
          }}
        >
          {showProfession ? professionTitle : 'Farmasi'} 💊
        </div>
      </div>
    </div>
  );
};
