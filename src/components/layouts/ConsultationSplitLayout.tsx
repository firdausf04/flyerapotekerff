import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';
import { Home, ClipboardList, User } from 'lucide-react';

export const ConsultationSplitLayout = ({
  topic,
  palette,
  pharmacistName,
  headerLabel = 'Info Kesehatan',
  pharmacyLogo,
  showPharmacyLogo = true,
  professionTitle = 'Apoteker',
  showProfession = true,
  styleSettings = defaultStyleSettings,
  format = 'instagram-feed'
}: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  // Split tips into two groups
  const midPoint = Math.ceil(topic.tips.length / 2);
  const leftTips = topic.tips.slice(0, midPoint);
  const rightTips = topic.tips.slice(midPoint);

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden relative"
      style={{ 
        backgroundColor: palette.background,
        padding: isPortrait ? '5% 5%' : '4%',
      }}
    >
      {/* Top decorative line */}
      <div 
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{ backgroundColor: palette.primary }}
      />

      {/* Header with logo */}
      <div className="flex items-center gap-2 mb-3" style={{ marginTop: isPortrait ? '2%' : '0' }}>
        {showPharmacyLogo && pharmacyLogo ? (
          <img 
            src={pharmacyLogo} 
            alt="Logo" 
            className="w-10 h-10 object-contain rounded"
            style={styles.headerShape}
          />
        ) : showPharmacyLogo ? (
          <div 
            className="w-10 h-10 rounded flex items-center justify-center"
            style={{ 
              backgroundColor: palette.primary + '15',
              border: `1px solid ${palette.primary}30`,
              ...styles.headerShape
            }}
          >
            <span className="text-lg">{topic.icon}</span>
          </div>
        ) : null}
      </div>

      {/* Main Title - Bold Typography */}
      <div className="mb-2">
        <h1 
          className="font-black uppercase leading-none tracking-tight"
          style={{ 
            color: palette.primary,
            fontSize: isPortrait ? `${2.2 * (styleSettings?.titleSize || 100) / 100}rem` : `${2.5 * (styleSettings?.titleSize || 100) / 100}rem`,
            lineHeight: '0.95',
          }}
        >
          {topic.title.split(' ').slice(0, -1).join(' ')}
        </h1>
        <h1 
          className="font-black uppercase leading-none tracking-tight"
          style={{ 
            color: palette.text,
            fontSize: isPortrait ? `${2.2 * (styleSettings?.titleSize || 100) / 100}rem` : `${2.5 * (styleSettings?.titleSize || 100) / 100}rem`,
            lineHeight: '0.95',
          }}
        >
          {topic.title.split(' ').slice(-1).join(' ')}
        </h1>
      </div>

      {/* Subtitle tagline */}
      <p 
        className="uppercase tracking-widest mb-4"
        style={{ 
          color: palette.accent,
          fontSize: `${0.6 * (styleSettings?.subtitleSize || 100) / 100}rem`,
          fontWeight: 500,
        }}
      >
        {topic.subtitle}
      </p>

      {/* Two Column Content */}
      <div 
        className="flex-1 flex gap-3"
        style={{ flexDirection: isPortrait ? 'column' : 'row' }}
      >
        {/* Left Column - Primary Tips */}
        <div 
          className="flex-1 flex flex-col"
          style={{ minHeight: isPortrait ? 'auto' : '100%' }}
        >
          {/* Section Header */}
          <div 
            className="flex items-center gap-2 px-3 py-1.5 mb-3 rounded-sm"
            style={{ 
              backgroundColor: palette.primary,
            }}
          >
            <Home 
              className="w-4 h-4" 
              style={{ color: palette.background }}
            />
            <span 
              className="font-bold uppercase tracking-wide"
              style={{ 
                color: palette.background,
                fontSize: `${0.7 * (styleSettings?.subtitleSize || 100) / 100}rem`,
              }}
            >
              Cegah Kesalahan, Kenali Perannya!
            </span>
          </div>

          {/* Tips List */}
          <div className="flex-1 space-y-2">
            {leftTips.map((tip, index) => (
              <div 
                key={index}
                className="flex gap-2 items-start"
              >
                <span 
                  className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ 
                    backgroundColor: palette.primary + '20',
                    color: palette.primary,
                  }}
                >
                  •
                </span>
                <p 
                  className="leading-snug"
                  style={{ 
                    color: palette.text,
                    fontSize: `${0.75 * (styleSettings?.tipSize || 100) / 100}rem`,
                  }}
                >
                  {tip}
                </p>
              </div>
            ))}
          </div>

          {/* Pharmacy Icon */}
          <div 
            className="mt-3 flex items-center justify-center"
            style={{ 
              width: isPortrait ? '50px' : '60px',
              height: isPortrait ? '50px' : '60px',
            }}
          >
            <div 
              className="w-full h-full flex items-center justify-center rounded-lg"
              style={{ 
                border: `2px solid ${palette.text}30`,
              }}
            >
              <Home 
                style={{ 
                  color: palette.text + '60',
                  width: '50%',
                  height: '50%',
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Column - Secondary Tips */}
        <div 
          className="flex-1 flex flex-col"
          style={{ minHeight: isPortrait ? 'auto' : '100%' }}
        >
          {/* Decorative Icon */}
          <div 
            className="flex justify-end mb-2"
          >
            <ClipboardList 
              className="w-8 h-8"
              style={{ color: palette.text + '40' }}
            />
          </div>

          {/* Section Header */}
          <div 
            className="flex items-center gap-2 px-3 py-1.5 mb-3 rounded-sm"
            style={{ 
              backgroundColor: palette.accent,
            }}
          >
            <span 
              className="font-bold uppercase tracking-wide"
              style={{ 
                color: palette.background,
                fontSize: `${0.7 * (styleSettings?.subtitleSize || 100) / 100}rem`,
              }}
            >
              Apa yang Bisa Anda Tanyakan?
            </span>
          </div>

          {/* Tips List */}
          <div className="flex-1 space-y-2">
            {rightTips.map((tip, index) => (
              <div 
                key={index}
                className="flex gap-2 items-start"
              >
                <span 
                  className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ 
                    backgroundColor: palette.accent + '30',
                    color: palette.accent,
                  }}
                >
                  •
                </span>
                <p 
                  className="leading-snug"
                  style={{ 
                    color: palette.text,
                    fontSize: `${0.75 * (styleSettings?.tipSize || 100) / 100}rem`,
                  }}
                >
                  {tip}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div 
            className="mt-3 px-3 py-2 rounded"
            style={{ 
              backgroundColor: palette.primary + '10',
              border: `2px solid ${palette.primary}`,
            }}
          >
            <p 
              className="text-center font-bold uppercase tracking-wide"
              style={{ 
                color: palette.primary,
                fontSize: `${0.6 * (styleSettings?.tipSize || 100) / 100}rem`,
              }}
            >
              Kesehatan Anda Berharga.<br/>
              Pastikan Setiap Langkah Pengobatan Anda Tepat dan Aman.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div 
        className="mt-3 pt-2 flex items-center justify-center gap-2"
        style={{ 
          borderTop: `1px solid ${palette.text}20`,
        }}
      >
        <User 
          className="w-4 h-4"
          style={{ color: palette.text + '60' }}
        />
        <span 
          className="font-medium uppercase tracking-wider"
          style={{ 
            color: palette.text,
            fontSize: `${0.65 * (styleSettings?.footerFontSize || 100) / 100}rem`,
          }}
        >
          {pharmacistName}
        </span>
        {showProfession && (
          <span 
            className="uppercase tracking-wider"
            style={{ 
              color: palette.text,
              opacity: 0.6,
              fontSize: `${0.55 * (styleSettings?.footerFontSize || 100) / 100}rem`,
            }}
          >
            • {professionTitle}
          </span>
        )}
      </div>
    </div>
  );
};
