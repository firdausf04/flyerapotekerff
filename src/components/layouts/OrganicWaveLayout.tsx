import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const OrganicWaveLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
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
        style={{ backgroundColor: palette.background, ...styles.footerIcon }}
      >
        💊
      </div>
    );
  };
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        padding: styles.isPortrait ? '6%' : '5%',
        paddingTop: styles.isPortrait ? '10%' : '5%',
        paddingBottom: styles.isPortrait ? '14%' : '5%',
      }}
    >
      {/* Organic Wave Background Elements */}
      <svg 
        className="absolute top-0 left-0 w-full h-32 opacity-60"
        viewBox="0 0 400 100" 
        preserveAspectRatio="none"
        style={{ transform: `scale(${styles.shapeScale})`, transformOrigin: 'top left' }}
      >
        <path 
          d="M0,50 C100,80 200,20 300,60 C350,75 400,45 400,45 L400,0 L0,0 Z" 
          fill={palette.primary}
        />
        <path 
          d="M0,40 C80,70 180,30 280,55 C340,68 400,38 400,38 L400,0 L0,0 Z" 
          fill={palette.secondary}
          opacity="0.5"
        />
      </svg>

      <svg 
        className="absolute bottom-0 right-0 w-full h-28 opacity-50"
        viewBox="0 0 400 80" 
        preserveAspectRatio="none"
        style={{ transform: `scale(${styles.shapeScale}) rotate(180deg)`, transformOrigin: 'center' }}
      >
        <path 
          d="M0,40 C100,60 200,20 300,50 C350,60 400,35 400,35 L400,0 L0,0 Z" 
          fill={palette.accent}
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3" style={styles.headerShape}>
          <div 
            className="rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: palette.background, boxShadow: `0 4px 15px ${palette.primary}30`, ...styles.headerIcon }}
          >
            {topic.icon}
          </div>
          <div>
            <p 
              className="font-medium opacity-70"
              style={styles.headerText}
            >
              {headerLabel}
            </p>
          </div>
        </div>

        {/* Title */}
        <h1 
          className="font-bold mb-1 leading-tight"
          style={{ color: palette.primary, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p className="opacity-70 mb-3" style={styles.subtitle}>{topic.subtitle}</p>

        {/* Tips with organic shapes */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-3 p-3 relative"
              style={{ 
                backgroundColor: `${palette.accent}40`,
                borderRadius: index % 2 === 0 ? '20px 8px 20px 8px' : '8px 20px 8px 20px',
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'center center'
              }}
            >
              <div 
                className="rounded-full font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  ...styles.badge
                }}
              >
                {index + 1}
              </div>
              <p className="leading-snug" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-3 p-3 rounded-2xl flex items-center justify-between"
          style={{ backgroundColor: palette.primary, ...styles.footerShape }}
        >
          <div className="flex items-center gap-2">
            {renderPharmacyLogo()}
            <div style={{ color: palette.background }}>
              {showProfession && <p style={{ opacity: 0.8, ...styles.footerText }}>{professionTitle}</p>}
              <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
            </div>
          </div>
          <div 
            className="px-3 py-1 rounded-full font-medium"
            style={{ backgroundColor: palette.background, color: palette.primary, ...styles.footerText }}
          >
            ✨ Sehat
          </div>
        </div>
      </div>
    </div>
  );
};
