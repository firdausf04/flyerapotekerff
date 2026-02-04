import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const PaperNoteLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  // Split tips for two notes
  const halfIndex = Math.ceil(topic.tips.length / 2);
  const leftTips = topic.tips.slice(0, halfIndex);
  const rightTips = topic.tips.slice(halfIndex);
  
  return (
    <div 
      className="w-full h-full flex flex-col p-4 relative font-serif"
      style={{ 
        backgroundColor: palette.accent,
        paddingTop: isPortrait ? '10%' : '4%',
        paddingBottom: isPortrait ? '12%' : '4%'
      }}
    >
      {/* Header - Sticky Note Title */}
      <div className="text-center mb-4">
        <div 
          className="inline-block px-4 py-2 shadow-sm transform -rotate-2"
          style={{ backgroundColor: palette.secondary }}
        >
          <h1 
            className="font-bold"
            style={{ 
              color: palette.text, 
              fontSize: `${1.5 * (styleSettings.titleSize / 100)}rem` 
            }}
          >
            {topic.icon} {topic.title}
          </h1>
        </div>
        <p 
          className="mt-2 italic opacity-70"
          style={{ 
            color: palette.text, 
            fontSize: `${0.75 * (styleSettings.subtitleSize / 100)}rem` 
          }}
        >
          {topic.subtitle}
        </p>
      </div>

      {/* Two Paper Notes */}
      <div className="flex-1 grid grid-rows-2 gap-3">
        {/* Top Note - Yellow tint */}
        <div 
          className="p-4 shadow-md transform rotate-1 relative"
          style={{ backgroundColor: '#FFFEF0' }}
        >
          {/* Pushpin */}
          <div 
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full shadow-sm"
            style={{ backgroundColor: palette.primary }}
          />
          
          <h3 
            className="font-bold border-b pb-1 mb-2"
            style={{ 
              borderColor: palette.accent,
              color: palette.text,
              fontSize: `${1 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            ✓ Langkah Penting
          </h3>
          <p 
            className="mb-2 opacity-80"
            style={{ 
              color: palette.text,
              fontSize: `${0.875 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            Yang harus dilakukan:
          </p>
          <ul 
            className="list-disc ml-4 space-y-1"
            style={{ 
              color: palette.text,
              fontSize: `${0.75 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            {leftTips.map((tip, i) => (
              <li key={i} className="leading-snug">{tip}</li>
            ))}
          </ul>
        </div>

        {/* Bottom Note - Blue tint */}
        <div 
          className="p-4 shadow-md transform -rotate-1 relative"
          style={{ backgroundColor: '#F0F8FF' }}
        >
          {/* Pushpin */}
          <div 
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full shadow-sm"
            style={{ backgroundColor: palette.secondary }}
          />
          
          <h3 
            className="font-bold border-b pb-1 mb-2"
            style={{ 
              borderColor: palette.accent,
              color: palette.text,
              fontSize: `${1 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            📌 Perlu Diingat
          </h3>
          <p 
            className="mb-2 opacity-80"
            style={{ 
              color: palette.text,
              fontSize: `${0.875 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            Hal penting lainnya:
          </p>
          <ul 
            className="list-disc ml-4 space-y-1"
            style={{ 
              color: palette.text,
              fontSize: `${0.75 * (styleSettings.tipSize / 100)}rem` 
            }}
          >
            {rightTips.map((tip, i) => (
              <li key={i} className="leading-snug">{tip}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div 
        className="mt-3 text-center font-bold opacity-70"
        style={{ 
          color: palette.text,
          fontSize: `${0.75 * (styleSettings.footerFontSize / 100)}rem` 
        }}
      >
        {showProfession ? `${professionTitle} • ` : ''}{pharmacistName}
      </div>
    </div>
  );
};
