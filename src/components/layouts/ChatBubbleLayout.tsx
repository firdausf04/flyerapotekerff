import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const ChatBubbleLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  // WhatsApp Dark theme colors
  const whatsappDark = {
    bg: '#0b141a',
    headerBg: '#1f2c34',
    inputBg: '#1f2c34',
    outgoing: '#005c4b',
    incoming: '#1f2c34',
    text: '#e9edef',
    textSecondary: '#8696a0',
    accent: '#00a884',
    checkmark: '#53bdeb'
  };
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: whatsappDark.bg,
        padding: isPortrait ? `${styles.safeAreaTop} 0 ${styles.safeAreaBottom} 0` : '0',
      }}
    >
      {/* WhatsApp Header */}
      <div 
        className="flex items-center gap-3 px-4 py-3"
        style={{ backgroundColor: whatsappDark.headerBg, ...styles.headerShape }}
      >
        <div className="flex items-center gap-3 flex-1">
          <div 
            className="rounded-full flex items-center justify-center overflow-hidden"
            style={{ 
              backgroundColor: whatsappDark.accent,
              ...styles.footerIcon 
            }}
          >
            {pharmacyLogo && showPharmacyLogo ? (
              <img src={pharmacyLogo} alt="Logo" className="w-full h-full object-cover" />
            ) : (
              <span className="text-white">👨‍⚕️</span>
            )}
          </div>
          <div className="flex-1">
            <p className="font-medium" style={{ color: whatsappDark.text, ...styles.headerText }}>{pharmacistName}</p>
            <p style={{ color: whatsappDark.textSecondary, fontSize: '0.7em' }}>online</p>
          </div>
        </div>
        <div className="flex items-center gap-4" style={{ color: whatsappDark.textSecondary }}>
          <span>📹</span>
          <span>📞</span>
          <span>⋮</span>
        </div>
      </div>

      {/* Chat messages area */}
      <div 
        className="flex-1 flex flex-col px-3 py-2 overflow-hidden"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23182229' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          gap: isPortrait ? '8px' : '6px'
        }}
      >
        {/* Date chip */}
        <div className="flex justify-center mb-2">
          <span 
            className="px-3 py-1 rounded-lg text-xs"
            style={{ backgroundColor: '#182229', color: whatsappDark.textSecondary }}
          >
            Hari ini
          </span>
        </div>

        {/* User question - outgoing message */}
        <div className="flex justify-end">
          <div 
            className="max-w-[85%] px-3 py-2 rounded-lg relative"
            style={{ 
              backgroundColor: whatsappDark.outgoing, 
              borderTopRightRadius: '4px'
            }}
          >
            <p className="font-medium" style={{ color: whatsappDark.text, ...styles.tipSm }}>
              {headerLabel}: {topic.title}?
            </p>
            <div className="flex items-center justify-end gap-1 mt-1">
              <span style={{ color: whatsappDark.textSecondary, fontSize: '0.6em' }}>09:41</span>
              <span style={{ color: whatsappDark.checkmark, fontSize: '0.7em' }}>✓✓</span>
            </div>
          </div>
        </div>

        {/* Pharmacist reply - incoming message */}
        <div className="flex justify-start">
          <div 
            className="max-w-[85%] px-3 py-2 rounded-lg"
            style={{ 
              backgroundColor: whatsappDark.incoming,
              borderTopLeftRadius: '4px'
            }}
          >
            <p className="mb-1" style={{ color: whatsappDark.accent, fontWeight: '500', ...styles.subtitle }}>
              {topic.icon} {topic.subtitle}
            </p>
            <span style={{ color: whatsappDark.textSecondary, fontSize: '0.6em' }}>09:42</span>
          </div>
        </div>

        {/* Tips as numbered incoming messages */}
        {topic.tips.map((tip, index) => (
          <div key={index} className="flex justify-start">
            <div 
              className="max-w-[85%] px-3 py-2 rounded-lg flex items-start gap-2"
              style={{ 
                backgroundColor: whatsappDark.incoming,
                borderTopLeftRadius: index === 0 ? '4px' : undefined
              }}
            >
              <span 
                className="rounded-full flex-shrink-0 flex items-center justify-center font-bold"
                style={{ 
                  backgroundColor: whatsappDark.accent, 
                  color: '#ffffff',
                  width: styles.badge.width,
                  height: styles.badge.height,
                  fontSize: styles.badge.fontSize
                }}
              >
                {index + 1}
              </span>
              <div className="flex-1">
                <p className="leading-snug" style={{ color: whatsappDark.text, ...styles.tipSm }}>
                  {tip}
                </p>
                <span style={{ color: whatsappDark.textSecondary, fontSize: '0.6em' }}>09:4{3 + index}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Consultation prompt */}
        <div className="flex justify-start mt-auto">
          <div 
            className="px-3 py-2 rounded-lg"
            style={{ backgroundColor: whatsappDark.incoming }}
          >
            <p style={{ color: whatsappDark.textSecondary, fontSize: '0.75em' }}>
              💊 Konsultasikan dengan apoteker untuk info lebih lanjut
            </p>
          </div>
        </div>
      </div>

      {/* WhatsApp Input bar */}
      <div className="px-2 py-2 flex items-center gap-2">
        <div 
          className="flex-1 flex items-center gap-3 px-4 py-2 rounded-full"
          style={{ backgroundColor: whatsappDark.inputBg }}
        >
          <span style={{ color: whatsappDark.textSecondary }}>😊</span>
          <p className="flex-1 text-sm" style={{ color: whatsappDark.textSecondary }}>
            Ketik pesan
          </p>
          <span style={{ color: whatsappDark.textSecondary }}>📎</span>
          <span style={{ color: whatsappDark.textSecondary }}>📷</span>
        </div>
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: whatsappDark.accent }}
        >
          <span className="text-white">🎤</span>
        </div>
      </div>
    </div>
  );
};
