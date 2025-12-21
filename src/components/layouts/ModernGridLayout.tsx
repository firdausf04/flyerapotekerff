import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ModernGridLayout = ({ topic, palette, pharmacistName, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        padding: styles.isPortrait ? '5% 6%' : '5%',
        paddingTop: styles.isPortrait ? '8%' : '5%',
        paddingBottom: styles.isPortrait ? '12%' : '5%',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div 
          className="px-3 py-1 rounded-full font-semibold inline-block"
          style={{ 
            backgroundColor: palette.primary, 
            color: palette.background,
            fontSize: styles.tipSm.fontSize
          }}
        >
          💊 Info Kesehatan
        </div>
        <span className="text-2xl leading-none">{topic.icon}</span>
      </div>

      {/* Main Title */}
      <h1 
        className="font-bold mb-1 leading-tight"
        style={{ color: palette.primary, ...styles.title }}
      >
        {topic.title}
      </h1>
      <p className="mb-3 opacity-80" style={styles.subtitle}>{topic.subtitle}</p>

      {/* Tips List */}
      <div className="flex-1 flex flex-col gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 p-3 rounded-xl flex items-start gap-3"
            style={{ 
              backgroundColor: palette.accent,
              padding: `${12 * styles.shapeScale}px`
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
        className="mt-3 pt-2 border-t flex items-center justify-between"
        style={{ borderColor: palette.accent }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="rounded-full flex items-center justify-center"
            style={{ 
              backgroundColor: palette.secondary, 
              color: palette.background,
              ...styles.badgeLg
            }}
          >
            👨‍⚕️
          </div>
          <div>
            <p className="text-xs opacity-60">Apoteker</p>
            <p className="font-semibold" style={styles.subtitle}>{pharmacistName}</p>
          </div>
        </div>
        <p className="text-xs opacity-60">Konsultasikan dengan ahli</p>
      </div>
    </div>
  );
};
