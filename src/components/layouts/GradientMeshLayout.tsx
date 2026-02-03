import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const GradientMeshLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        background: `
          radial-gradient(ellipse at 0% 0%, ${palette.primary}60 0%, transparent 50%),
          radial-gradient(ellipse at 100% 0%, ${palette.secondary}60 0%, transparent 50%),
          radial-gradient(ellipse at 50% 50%, ${palette.accent}40 0%, transparent 50%),
          radial-gradient(ellipse at 0% 100%, ${palette.secondary}60 0%, transparent 50%),
          radial-gradient(ellipse at 100% 100%, ${palette.primary}60 0%, transparent 50%),
          ${palette.background}
        `,
        padding: isPortrait ? `${styles.safeAreaTop} 5% ${styles.safeAreaBottom} 5%` : '5%',
      }}
    >
      {/* Floating mesh elements */}
      <div 
        className="absolute top-10 right-10 w-32 h-32 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: palette.primary }}
      />
      <div 
        className="absolute bottom-20 left-5 w-40 h-40 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.secondary }}
      />
      <div 
        className="absolute top-1/3 left-1/2 w-24 h-24 rounded-full blur-2xl opacity-50"
        style={{ backgroundColor: palette.accent }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4" style={styles.headerShape}>
          <span style={styles.headerIcon}>{topic.icon}</span>
          <span 
            className="px-4 py-1.5 rounded-full font-semibold backdrop-blur-sm"
            style={{ 
              backgroundColor: 'rgba(255,255,255,0.3)',
              color: palette.text,
              ...styles.headerText
            }}
          >
            💊 {headerLabel}
          </span>
        </div>

        {/* Title */}
        <h1 
          className="font-bold mb-2 leading-tight"
          style={{ color: palette.text, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p 
          className="mb-4 opacity-80"
          style={{ color: palette.text, ...styles.subtitle }}
        >
          {topic.subtitle}
        </p>

        {/* Tips */}
        <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-3 rounded-xl backdrop-blur-sm"
              style={{ 
                backgroundColor: 'rgba(255,255,255,0.25)',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              <span 
                className="rounded-full flex-shrink-0 flex items-center justify-center font-bold"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {index + 1}
              </span>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-4 pt-3 flex items-center gap-3 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.3)', ...styles.footerShape }}
        >
          {showPharmacyLogo && (
            pharmacyLogo ? (
              <img src={pharmacyLogo} alt="Logo" className="rounded-full object-cover" style={styles.footerIcon} />
            ) : (
              <div 
                className="rounded-full flex items-center justify-center backdrop-blur-sm"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  ...styles.footerIcon
                }}
              >
                👨‍⚕️
              </div>
            )
          )}
          <div>
            {showProfession && <p style={{ color: palette.text, opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
            <p className="font-semibold" style={{ color: palette.text, ...styles.footerTextLg }}>{pharmacistName}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
