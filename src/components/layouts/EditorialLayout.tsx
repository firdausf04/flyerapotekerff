import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const EditorialLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col relative"
      style={{ backgroundColor: palette.background }}
    >
      {/* Top bar */}
      <div 
        className="flex items-center justify-between px-5 py-2 border-b"
        style={{ 
          borderColor: palette.text + '20',
          marginTop: isPortrait ? styles.safeAreaTop : '0',
        }}
      >
        <span className="text-xs font-light tracking-[0.3em] uppercase" style={{ color: palette.text }}>
          HEALTH JOURNAL
        </span>
        <span className="text-xs" style={{ color: palette.text + '80' }}>Vol. 1 Issue 12</span>
      </div>

      {/* Main content */}
      <div 
        className="flex-1 flex flex-col px-5 py-4"
        style={{ paddingBottom: isPortrait ? styles.safeAreaBottom : '1rem' }}
      >
        {/* Feature icon */}
        <div className="flex justify-center mb-3" style={styles.headerShape}>
          <span style={styles.headerIcon}>{topic.icon}</span>
        </div>

        {/* Headline */}
        <div className="text-center mb-4">
          <p 
            className="text-xs uppercase tracking-[0.2em] mb-2 font-medium"
            style={{ color: palette.secondary }}
          >
            {headerLabel}
          </p>
          <h1 
            className="font-serif font-bold leading-tight mb-2"
            style={{ 
              color: palette.primary,
              fontFamily: 'Georgia, serif',
              ...styles.titleLg
            }}
          >
            {topic.title}
          </h1>
          <div 
            className="w-16 h-0.5 mx-auto mb-2"
            style={{ backgroundColor: palette.secondary }}
          />
          <p 
            className="italic"
            style={{ color: palette.text + 'CC', ...styles.subtitle }}
          >
            {topic.subtitle}
          </p>
        </div>

        {/* Tips as columns */}
        <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex gap-3 pb-2 border-b"
              style={{ borderColor: palette.text + '15' }}
            >
              <span 
                className="font-serif font-bold leading-none"
                style={{ 
                  color: palette.primary,
                  fontFamily: 'Georgia, serif',
                  ...styles.titleLg
                }}
              >
                {index + 1}
              </span>
              <p 
                className="leading-snug flex-1"
                style={{ color: palette.text, ...styles.tipSm }}
              >
                {tip}
              </p>
            </div>
          ))}
        </div>

        {/* Author section */}
        <div 
          className="mt-3 pt-3 flex items-center justify-between border-t"
          style={{ borderColor: palette.text + '20', ...styles.footerShape }}
        >
          <div className="flex items-center gap-3">
            <div 
              className="rounded-full flex items-center justify-center border-2"
              style={{ borderColor: palette.primary, ...styles.footerIcon }}
            >
              👨‍⚕️
            </div>
            <div>
              <p 
                className="uppercase tracking-wider"
                style={{ color: palette.text + '80', ...styles.footerText }}
              >
                {showProfession ? `Kolom ${professionTitle}` : 'Kolom Kesehatan'}
              </p>
              <p 
                className="font-serif font-semibold"
                style={{ 
                  color: palette.primary,
                  fontFamily: 'Georgia, serif',
                  ...styles.footerTextLg
                }}
              >
                {pharmacistName}
              </p>
            </div>
          </div>
          <p 
            className="italic"
            style={{ color: palette.text + '60', ...styles.footerText }}
          >
            "Konsultasikan dengan ahli"
          </p>
        </div>
      </div>
    </div>
  );
};
