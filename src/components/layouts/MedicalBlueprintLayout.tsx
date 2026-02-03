import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const MedicalBlueprintLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  const gridColor = palette.primary + '20';
  
  return (
    <div 
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ 
        backgroundColor: '#0A1628',
        backgroundImage: `
          linear-gradient(${gridColor} 1px, transparent 1px),
          linear-gradient(90deg, ${gridColor} 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px',
        padding: isPortrait ? `${styles.safeAreaTop} 5% ${styles.safeAreaBottom} 5%` : '5%',
      }}
    >
      {/* Corner decorations */}
      <div 
        className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2"
        style={{ borderColor: palette.primary }}
      />
      <div 
        className="absolute top-3 right-3 w-8 h-8 border-r-2 border-t-2"
        style={{ borderColor: palette.primary }}
      />
      <div 
        className="absolute bottom-3 left-3 w-8 h-8 border-l-2 border-b-2"
        style={{ borderColor: palette.primary }}
      />
      <div 
        className="absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2"
        style={{ borderColor: palette.primary }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-3 relative z-10" style={styles.headerShape}>
        <div className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full animate-pulse"
            style={{ backgroundColor: palette.secondary }}
          />
          <span 
            className="font-mono uppercase tracking-wider"
            style={{ color: palette.primary, ...styles.headerText }}
          >
            MED-INFO // ACTIVE
          </span>
        </div>
        <div 
          className="px-3 py-1 border font-mono"
          style={{ borderColor: palette.primary, color: palette.primary, ...styles.headerText }}
        >
          💊 {headerLabel.toUpperCase()}
        </div>
      </div>

      {/* Title section */}
      <div 
        className="mb-4 pb-3 border-b relative z-10"
        style={{ borderColor: palette.primary + '40' }}
      >
        <div className="flex items-start gap-3">
          <span 
            className="p-2 border"
            style={{ borderColor: palette.primary + '60', ...styles.headerIcon }}
          >
            {topic.icon}
          </span>
          <div>
            <h1 
              className="font-mono font-bold leading-tight uppercase"
              style={{ color: palette.primary, ...styles.title }}
            >
              {topic.title}
            </h1>
            <p 
              className="font-mono mt-1"
              style={{ color: palette.secondary, ...styles.tipXs }}
            >
              {topic.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Tips as technical specs */}
      <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'} relative z-10`}>
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 flex items-start gap-3 p-2 border-l-2"
            style={{ 
              borderColor: palette.primary,
              backgroundColor: palette.primary + '08'
            }}
          >
            <div className="flex flex-col items-center">
              <span 
                className="font-mono font-bold"
                style={{ color: palette.secondary, ...styles.tipXs }}
              >
                [{String(index + 1).padStart(2, '0')}]
              </span>
              <div 
                className="w-px h-full mt-1"
                style={{ backgroundColor: palette.primary + '40' }}
              />
            </div>
            <p 
              className="font-mono leading-snug"
              style={{ color: '#E2E8F0', ...styles.tipSm }}
            >
              {tip}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-3 pt-3 flex items-center justify-between border-t relative z-10"
        style={{ borderColor: palette.primary + '40', ...styles.footerShape }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="border flex items-center justify-center"
            style={{ borderColor: palette.primary, ...styles.footerIcon }}
          >
            👨‍⚕️
          </div>
          <div>
            <p 
              className="font-mono uppercase"
              style={{ color: palette.primary + '80', ...styles.footerText }}
            >
              {showProfession ? `Authorized ${professionTitle}` : 'Authorized By'}
            </p>
            <p 
              className="font-mono font-bold"
              style={{ color: palette.primary, ...styles.footerTextLg }}
            >
              {pharmacistName}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p 
            className="font-mono"
            style={{ color: palette.secondary, ...styles.footerText }}
          >
            CONSULT.REQ
          </p>
          <p 
            className="font-mono"
            style={{ color: palette.primary + '60', ...styles.footerText }}
          >
            ████████████
          </p>
        </div>
      </div>
    </div>
  );
};
