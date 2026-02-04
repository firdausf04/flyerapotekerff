import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const GeometricLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  const renderPharmacyLogo = () => {
    if (!showPharmacyLogo) return null;
    if (pharmacyLogo) {
      return (
        <img 
          src={pharmacyLogo} 
          alt="Logo Apotek" 
          className="object-cover"
          style={{ 
            ...styles.footerIcon,
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
          }}
        />
      );
    }
    return (
      <div 
        className="flex items-center justify-center"
        style={{ 
          backgroundColor: palette.primary, 
          color: palette.background, 
          ...styles.footerIcon,
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
        }}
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
      {/* Geometric Background Shapes */}
      <div 
        className="absolute -top-8 -right-8 w-32 h-32 opacity-20"
        style={{ 
          backgroundColor: palette.primary,
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          transform: `scale(${styles.shapeScale}) rotate(15deg)`
        }}
      />
      <div 
        className="absolute top-20 -left-6 w-24 h-24 opacity-15"
        style={{ 
          backgroundColor: palette.secondary,
          clipPath: 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)',
          transform: `scale(${styles.shapeScale}) rotate(-10deg)`
        }}
      />
      <div 
        className="absolute -bottom-4 right-10 w-20 h-20 opacity-25"
        style={{ 
          backgroundColor: palette.accent,
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          transform: `scale(${styles.shapeScale})`
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-3" style={styles.headerShape}>
          <div 
            className="flex items-center justify-center"
            style={{ 
              backgroundColor: palette.primary,
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              ...styles.headerIcon
            }}
          >
            {topic.icon}
          </div>
          <div 
            className="px-4 py-1 font-bold"
            style={{ 
              backgroundColor: palette.accent,
              color: palette.text,
              clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
              ...styles.headerText
            }}
          >
            {headerLabel}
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

        {/* Tips with geometric badges */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-3 p-2 border-l-4"
              style={{ 
                borderColor: palette.primary,
                backgroundColor: `${palette.accent}30`,
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'left center'
              }}
            >
              <div 
                className="font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  clipPath: index % 2 === 0 
                    ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' 
                    : 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  ...styles.badgeLg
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
          className="mt-3 p-3 flex items-center justify-between"
          style={{ 
            backgroundColor: palette.primary, 
            clipPath: 'polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)',
            ...styles.footerShape 
          }}
        >
          <div className="flex items-center gap-2" style={{ color: palette.background }}>
            {renderPharmacyLogo()}
            <div>
              {showProfession && <p style={{ opacity: 0.8, ...styles.footerText }}>{professionTitle}</p>}
              <p className="font-bold" style={styles.footerTextLg}>{pharmacistName}</p>
            </div>
          </div>
          <div 
            className="px-3 py-1 font-bold flex items-center justify-center"
            style={{ 
              backgroundColor: palette.background, 
              color: palette.primary,
              clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)',
              ...styles.footerText
            }}
          >
            ⬡ TRUSTED
          </div>
        </div>
      </div>
    </div>
  );
};
