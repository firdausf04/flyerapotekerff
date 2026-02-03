import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const DuotoneLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ backgroundColor: palette.primary }}
    >
      {/* Diagonal split */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${palette.primary} 50%, ${palette.secondary} 50%)`,
        }}
      />

      {/* Content */}
      <div 
        className="relative z-10 flex-1 flex flex-col"
        style={{ padding: isPortrait ? `${styles.safeAreaTop} 5% ${styles.safeAreaBottom} 5%` : '5%' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3" style={styles.headerShape}>
          <div 
            className="px-3 py-1 rounded-full font-bold"
            style={{ 
              backgroundColor: palette.background, 
              color: palette.primary,
              ...styles.headerText
            }}
          >
            💊 {headerLabel}
          </div>
          <span 
            style={{ filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.2))', ...styles.headerIcon }}
          >
            {topic.icon}
          </span>
        </div>

        {/* Title */}
        <h1 
          className="font-black mb-2 leading-tight uppercase tracking-tight"
          style={{ color: palette.background, ...styles.titleLg }}
        >
          {topic.title}
        </h1>
        <p 
          className="mb-4 font-medium"
          style={{ color: palette.accent, ...styles.subtitle }}
        >
          {topic.subtitle}
        </p>

        {/* Tips */}
        <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-3 p-3 rounded-lg"
              style={{ 
                backgroundColor: index % 2 === 0 
                  ? `${palette.background}20` 
                  : `${palette.background}10`
              }}
            >
              <div 
                className="rounded-full font-black flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.background, 
                  color: palette.primary,
                  ...styles.badgeLg
                }}
              >
                {index + 1}
              </div>
              <p 
                className="leading-snug font-medium"
                style={{ color: palette.background, ...styles.tipSm }}
              >
                {tip}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-3 pt-3 flex items-center justify-between border-t"
          style={{ borderColor: `${palette.background}30`, ...styles.footerShape }}
        >
          <div className="flex items-center gap-2">
            <div 
              className="rounded-full flex items-center justify-center"
              style={{ backgroundColor: palette.background, ...styles.footerIcon }}
            >
              👨‍⚕️
            </div>
            <div>
              {showProfession && <p style={{ color: palette.background, opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
              <p className="font-bold" style={{ color: palette.background, ...styles.footerTextLg }}>{pharmacistName}</p>
            </div>
          </div>
          <div 
            className="font-semibold px-2 py-1 rounded"
            style={{ 
              backgroundColor: `${palette.background}20`,
              color: palette.background,
              ...styles.footerText
            }}
          >
            Konsultasikan
          </div>
        </div>
      </div>
    </div>
  );
};
