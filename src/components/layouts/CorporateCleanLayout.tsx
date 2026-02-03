import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';

export const CorporateCleanLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  // Corporate color scheme - professional blue/gray
  const corporate = {
    primary: '#1e40af',
    secondary: '#3b82f6',
    accent: '#f1f5f9',
    text: '#1e293b',
    textLight: '#64748b',
    bg: '#ffffff',
    border: '#e2e8f0'
  };
  
  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ 
        backgroundColor: corporate.bg,
        padding: isPortrait ? `${styles.safeAreaTop} 5% ${styles.safeAreaBottom} 5%` : '5%',
      }}
    >
      {/* Corporate Header */}
      <div 
        className="flex items-center justify-between pb-3 mb-4 border-b-2"
        style={{ borderColor: corporate.primary, ...styles.headerShape }}
      >
        <div className="flex items-center gap-3">
          {showPharmacyLogo && pharmacyLogo ? (
            <img src={pharmacyLogo} alt="Logo" className="rounded object-cover" style={{ width: '40px', height: '40px' }} />
          ) : (
            <div 
              className="rounded flex items-center justify-center font-bold"
              style={{ 
                backgroundColor: corporate.primary,
                color: '#ffffff',
                width: '40px',
                height: '40px'
              }}
            >
              💊
            </div>
          )}
          <div>
            <p className="font-bold" style={{ color: corporate.primary, ...styles.headerText }}>{headerLabel}</p>
            <p style={{ color: corporate.textLight, fontSize: '0.7em' }}>Informasi Kesehatan Terpercaya</p>
          </div>
        </div>
        <span style={{ fontSize: '1.5em' }}>{topic.icon}</span>
      </div>

      {/* Title Section */}
      <div className="mb-4">
        <h1 
          className="font-bold leading-tight mb-2"
          style={{ color: corporate.text, ...styles.title }}
        >
          {topic.title}
        </h1>
        <p style={{ color: corporate.textLight, ...styles.subtitle }}>
          {topic.subtitle}
        </p>
      </div>

      {/* Content Cards */}
      <div className={`flex-1 flex flex-col ${isPortrait ? 'gap-3' : 'gap-2'}`}>
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 rounded-lg border"
            style={{ 
              backgroundColor: corporate.accent,
              borderColor: corporate.border
            }}
          >
            <span 
              className="rounded flex-shrink-0 flex items-center justify-center font-bold"
              style={{ 
                backgroundColor: corporate.primary, 
                color: '#ffffff',
                ...styles.badge
              }}
            >
              {index + 1}
            </span>
            <p className="leading-snug" style={{ color: corporate.text, ...styles.tipSm }}>{tip}</p>
          </div>
        ))}
      </div>

      {/* Corporate Footer */}
      <div 
        className="mt-4 pt-3 flex items-center justify-between border-t-2"
        style={{ borderColor: corporate.border, ...styles.footerShape }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="rounded-full flex items-center justify-center"
            style={{ 
              backgroundColor: corporate.accent,
              border: `2px solid ${corporate.primary}`,
              ...styles.footerIcon
            }}
          >
            👨‍⚕️
          </div>
          <div>
            <p className="font-semibold" style={{ color: corporate.text, ...styles.footerTextLg }}>{pharmacistName}</p>
            {showProfession && <p style={{ color: corporate.textLight, ...styles.footerText }}>{professionTitle}</p>}
          </div>
        </div>
        <div 
          className="px-3 py-1 rounded"
          style={{ backgroundColor: corporate.primary, color: '#ffffff', fontSize: '0.7em' }}
        >
          Verified
        </div>
      </div>
    </div>
  );
};
