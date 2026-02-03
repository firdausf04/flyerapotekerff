import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const BentoGridLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col gap-3"
      style={{ 
        backgroundColor: palette.background,
        padding: isPortrait ? `${styles.safeAreaTop} 4% ${styles.safeAreaBottom} 4%` : '4%',
      }}
    >
      {/* Top row: Title + Icon */}
      <div className="flex gap-3" style={{ height: isPortrait ? '18%' : '25%', ...styles.headerShape }}>
        {/* Title box */}
        <div 
          className="flex-[2] p-4 rounded-2xl flex flex-col justify-center"
          style={{ backgroundColor: palette.primary }}
        >
          <p className="font-semibold mb-1 uppercase" style={{ color: palette.accent, ...styles.headerText }}>
            💊 {headerLabel}
          </p>
          <h1 
            className="font-bold leading-tight"
            style={{ color: palette.background, ...styles.title }}
          >
            {topic.title}
          </h1>
        </div>
        {/* Icon box */}
        <div 
          className="flex-1 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: palette.accent }}
        >
          <span style={styles.headerIcon}>{topic.icon}</span>
        </div>
      </div>

      {/* Subtitle bar */}
      <div 
        className="px-4 py-2 rounded-xl"
        style={{ backgroundColor: palette.secondary + '20' }}
      >
        <p className="text-center font-medium" style={{ color: palette.text, ...styles.subtitle }}>
          {topic.subtitle}
        </p>
      </div>

      {/* Tips grid - asymmetric bento style */}
      <div className={`flex-1 grid ${isPortrait ? 'grid-cols-1' : 'grid-cols-2'} gap-3`}>
        {isPortrait ? (
          // Portrait: vertical stack
          topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 p-3 rounded-2xl flex items-start gap-3"
              style={{ backgroundColor: index % 2 === 0 ? palette.accent : palette.primary + '15' }}
            >
              <div 
                className="rounded-lg font-bold flex items-center justify-center"
                style={{ backgroundColor: palette.primary, color: palette.background, ...styles.badgeLg }}
              >
                {index + 1}
              </div>
              <p className="leading-snug flex-1" style={{ color: palette.text, ...styles.tipSm }}>
                {tip}
              </p>
            </div>
          ))
        ) : (
          // Square: bento grid
          <>
            {/* Large tip 1 */}
            <div 
              className="row-span-2 p-3 rounded-2xl flex flex-col"
              style={{ backgroundColor: palette.accent }}
            >
              <div 
                className="rounded-lg font-bold flex items-center justify-center mb-2"
                style={{ backgroundColor: palette.primary, color: palette.background, ...styles.badgeLg }}
              >
                1
              </div>
              <p className="leading-snug flex-1" style={{ color: palette.text, ...styles.tipSm }}>
                {topic.tips[0]}
              </p>
            </div>

            {/* Small tip 2 */}
            <div 
              className="p-3 rounded-2xl flex flex-col"
              style={{ backgroundColor: palette.primary + '15' }}
            >
              <div 
                className="rounded-lg font-bold flex items-center justify-center mb-1"
                style={{ backgroundColor: palette.primary, color: palette.background, ...styles.badge }}
              >
                2
              </div>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipXs }}>
                {topic.tips[1]}
              </p>
            </div>

            {/* Small tip 3 */}
            <div 
              className="p-3 rounded-2xl flex flex-col"
              style={{ backgroundColor: palette.secondary + '20' }}
            >
              <div 
                className="rounded-lg font-bold flex items-center justify-center mb-1"
                style={{ backgroundColor: palette.secondary, color: palette.background, ...styles.badge }}
              >
                3
              </div>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipXs }}>
                {topic.tips[2]}
              </p>
            </div>

            {/* Tips 4 & 5 row */}
            <div 
              className="p-3 rounded-2xl flex flex-col"
              style={{ backgroundColor: palette.accent }}
            >
              <div 
                className="rounded-lg font-bold flex items-center justify-center mb-1"
                style={{ backgroundColor: palette.primary, color: palette.background, ...styles.badge }}
              >
                4
              </div>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipXs }}>
                {topic.tips[3]}
              </p>
            </div>

            <div 
              className="p-3 rounded-2xl flex flex-col"
              style={{ backgroundColor: palette.primary + '10' }}
            >
              <div 
                className="rounded-lg font-bold flex items-center justify-center mb-1"
                style={{ backgroundColor: palette.primary, color: palette.background, ...styles.badge }}
              >
                5
              </div>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipXs }}>
                {topic.tips[4]}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div 
        className="flex items-center justify-between p-3 rounded-xl"
        style={{ backgroundColor: palette.primary, ...styles.footerShape }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="rounded-full bg-white/20 flex items-center justify-center"
            style={styles.footerIcon}
          >
            👨‍⚕️
          </div>
          <div>
            {showProfession && <p style={{ color: palette.background, opacity: 0.7, ...styles.footerText }}>{professionTitle}</p>}
            <p className="font-bold" style={{ color: palette.background, ...styles.footerTextLg }}>{pharmacistName}</p>
          </div>
        </div>
        <p style={{ color: palette.accent, ...styles.footerText }}>Konsultasikan ✓</p>
      </div>
    </div>
  );
};
