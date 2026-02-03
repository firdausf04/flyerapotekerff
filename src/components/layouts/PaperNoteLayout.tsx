import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const PaperNoteLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  return (
    <div 
      className="w-full h-full"
      style={{ 
        backgroundColor: palette.accent,
        padding: styles.isPortrait ? '4%' : '4%',
        paddingTop: styles.isPortrait ? '6%' : '4%',
        paddingBottom: styles.isPortrait ? '10%' : '4%',
      }}
    >
      {/* Paper effect */}
      <div 
        className="w-full h-full rounded-lg p-5 flex flex-col relative"
        style={{ 
          backgroundColor: '#FFFEF5',
          color: palette.text,
          boxShadow: '3px 3px 0 rgba(0,0,0,0.1)',
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #E5E5E5 28px)'
        }}
      >
        {/* Clip decoration */}
        <div 
          className="absolute -top-1 left-6 w-6 h-7 rounded-b-full"
          style={{ backgroundColor: palette.primary }}
        />

        {/* Header stamp */}
        <div className="flex items-start justify-between mb-2" style={styles.headerShape}>
          <div 
            className="px-3 py-1 rounded border-2 border-dashed transform -rotate-2"
            style={{ borderColor: palette.primary, color: palette.primary }}
          >
            <span style={{ marginRight: '0.25rem', ...styles.headerIcon }}>{topic.icon}</span>
            <span className="font-bold" style={styles.headerText}>{headerLabel.toUpperCase()}</span>
          </div>
          <div 
            className="rounded-full border-2 flex items-center justify-center"
            style={{ 
              borderColor: palette.secondary, 
              color: palette.secondary,
              ...styles.headerIcon
            }}
          >
            Rx
          </div>
        </div>

        {/* Title */}
        <h1 
          className="font-bold mb-0.5 underline decoration-wavy decoration-1"
          style={{ color: palette.primary, textDecorationColor: palette.secondary, fontSize: styles.title.fontSize }}
        >
          {topic.title}
        </h1>
        <p className="italic opacity-70 mb-3" style={styles.subtitle}>{topic.subtitle}</p>

        {/* Tips as checklist */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index} 
              className="flex-1 flex items-start gap-3"
              style={{ 
                transform: `scale(${styles.shapeScale})`,
                transformOrigin: 'left center'
              }}
            >
              <div 
                className="rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center"
                style={{ 
                  borderColor: palette.primary, 
                  color: palette.primary,
                  width: styles.badge.width,
                  height: styles.badge.height,
                  fontSize: styles.tipXs.fontSize
                }}
              >
                ✓
              </div>
              <p className="leading-snug" style={styles.tip}>{tip}</p>
            </div>
          ))}
        </div>

        {/* Signature area */}
        <div 
          className="mt-3 pt-2 border-t-2 border-dashed"
          style={{ borderColor: palette.accent, ...styles.footerShape }}
        >
          <div className="flex items-end justify-between">
            <div>
              <p style={{ opacity: 0.5, ...styles.footerText }}>Dibuat oleh:</p>
              <p 
                className="font-bold italic"
                style={{ fontFamily: 'cursive', color: palette.primary, ...styles.footerTextLg }}
              >
                {pharmacistName}
              </p>
            </div>
            <div 
              className="px-3 py-1 rounded font-bold"
              style={{ backgroundColor: palette.secondary, color: palette.background, ...styles.footerText }}
            >
              💊 {showProfession ? professionTitle.toUpperCase() : 'FARMASI'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
