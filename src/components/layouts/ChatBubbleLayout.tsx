import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ChatBubbleLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: palette.background,
        padding: isPortrait ? `${styles.safeAreaTop} 4% ${styles.safeAreaBottom} 4%` : '4%',
      }}
    >
      {/* Chat header */}
      <div 
        className="flex items-center gap-3 p-3 rounded-xl mb-3"
        style={{ backgroundColor: palette.primary, ...styles.headerShape }}
      >
        <div 
          className="rounded-full bg-white/20 flex items-center justify-center"
          style={styles.footerIcon}
        >
          👨‍⚕️
        </div>
        <div className="flex-1">
          <p className="font-bold" style={{ color: palette.background, ...styles.headerText }}>{pharmacistName}</p>
          <p style={{ color: palette.background, opacity: 0.8, ...styles.footerText }}>Apoteker • Online</p>
        </div>
        <span style={styles.headerIcon}>{topic.icon}</span>
      </div>

      {/* Chat messages */}
      <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'} overflow-hidden`}>
        {/* User question bubble */}
        <div className="flex justify-end">
          <div 
            className="max-w-[80%] p-3 rounded-2xl rounded-br-sm"
            style={{ backgroundColor: palette.primary, color: palette.background }}
          >
            <p className="font-medium" style={styles.tipSm}>{topic.title}?</p>
          </div>
        </div>

        {/* Pharmacist reply bubble */}
        <div className="flex justify-start">
          <div 
            className="max-w-[90%] p-3 rounded-2xl rounded-bl-sm"
            style={{ backgroundColor: palette.accent }}
          >
            <p className="mb-2 font-medium" style={{ color: palette.primary, ...styles.subtitle }}>
              {topic.subtitle}
            </p>
          </div>
        </div>

        {/* Tips as chat bubbles */}
        {topic.tips.map((tip, index) => (
          <div key={index} className="flex justify-start">
            <div 
              className="max-w-[90%] p-3 rounded-2xl rounded-bl-sm flex items-start gap-2"
              style={{ backgroundColor: palette.accent }}
            >
              <span 
                className="rounded-full flex-shrink-0 flex items-center justify-center font-bold"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  width: styles.badge.width,
                  height: styles.badge.height,
                  fontSize: styles.badge.fontSize
                }}
              >
                {index + 1}
              </span>
              <p className="leading-snug" style={{ color: palette.text, ...styles.tipSm }}>
                {tip}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        <div className="flex justify-start mt-auto">
          <div 
            className="p-3 rounded-2xl rounded-bl-sm flex items-center gap-1"
            style={{ backgroundColor: palette.accent }}
          >
            <span className="text-xs" style={{ color: palette.text + '80' }}>💊 Konsultasikan dengan apoteker</span>
          </div>
        </div>
      </div>

      {/* Input bar */}
      <div 
        className="mt-3 p-3 rounded-full flex items-center gap-2"
        style={{ backgroundColor: palette.accent }}
      >
        <span className="text-lg">💬</span>
        <p className="text-sm flex-1 opacity-50" style={{ color: palette.text }}>
          Ketik pertanyaan Anda...
        </p>
        <div 
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: palette.primary }}
        >
          <span className="text-sm" style={{ color: palette.background }}>➤</span>
        </div>
      </div>
    </div>
  );
};
