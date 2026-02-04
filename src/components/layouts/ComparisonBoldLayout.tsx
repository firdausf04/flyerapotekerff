import { LayoutProps, getLayoutStyles } from './types';
import { defaultStyleSettings } from '@/components/StyleEditor';
import { CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

export const ComparisonBoldLayout = ({ topic, palette, pharmacistName, headerLabel = 'Info Kesehatan', pharmacyLogo, showPharmacyLogo = true, professionTitle = 'Apoteker', showProfession = true, styleSettings = defaultStyleSettings, format = 'instagram-feed', secondColumnTitle = 'Hindari Ini', secondColumnSubtitle = 'Kesalahan umum yang harus dihindari' }: LayoutProps) => {
  const styles = getLayoutStyles(styleSettings, format);
  const isPortrait = format === 'tiktok-story';
  
  const halfTips = Math.ceil(topic.tips.length / 2);
  const doTips = topic.tips.slice(0, halfTips);
  const dontTips = topic.tips.slice(halfTips);
  
  return (
    <div 
      className={`w-full h-full grid ${isPortrait ? 'grid-rows-2' : 'grid-cols-2'} relative font-sans`}
    >
      {/* Left/Top - Do This */}
      <div 
        className="flex flex-col justify-center items-start relative overflow-hidden"
        style={{ 
          backgroundColor: palette.primary, 
          color: '#FFFFFF',
          padding: isPortrait ? '12% 6% 6% 6%' : '8%',
        }}
      >
        {/* Glow effect */}
        <div 
          className="absolute top-0 left-0 w-32 h-32 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: '#FFFFFF' }}
        />
        
        <span 
          className="text-xs font-bold uppercase tracking-widest mb-2 opacity-80"
          style={styles.headerText}
        >
          Do This ✓
        </span>
        
        <h2 
          className="font-black uppercase leading-none mb-4"
          style={{ fontSize: `${2 * (styleSettings.titleSize / 100)}rem` }}
        >
          {topic.title.split(' ').slice(0, 3).join(' ')}
        </h2>
        
        <p 
          className="font-medium mb-4 opacity-90"
          style={{ fontSize: `${1 * (styleSettings.tipSize / 100)}rem` }}
        >
          {topic.subtitle}
        </p>
        
        <ul className="space-y-2">
          {doTips.map((tip, index) => (
            <li 
              key={index} 
              className="flex gap-2 items-start"
              style={{ fontSize: `${0.9 * (styleSettings.tipSize / 100)}rem` }}
            >
              <CheckCircle2 size={14} className="text-green-400 shrink-0 mt-0.5" />
              <span className="leading-snug">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right/Bottom - Or This */}
      <div 
        className="flex flex-col justify-center items-start relative overflow-hidden"
        style={{ 
          backgroundColor: palette.background, 
          color: palette.text,
          padding: isPortrait ? '6% 6% 16% 6%' : '8%',
        }}
      >
        <span 
          className="text-xs font-bold uppercase tracking-widest mb-2 text-red-500"
          style={styles.headerText}
        >
          Or This ✗
        </span>
        
        <h2 
          className="font-black uppercase leading-none mb-4"
          style={{ fontSize: `${2 * (styleSettings.titleSize / 100)}rem` }}
        >
          {secondColumnTitle}
        </h2>
        
        <p 
          className="font-medium mb-4 opacity-80"
          style={{ fontSize: `${1 * (styleSettings.tipSize / 100)}rem` }}
        >
          {secondColumnSubtitle}
        </p>
        
        <ul className="space-y-2">
          {dontTips.map((tip, index) => (
            <li 
              key={index} 
              className="flex gap-2 items-start"
              style={{ fontSize: `${0.9 * (styleSettings.tipSize / 100)}rem` }}
            >
              <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
              <span className="leading-snug">{tip}</span>
            </li>
          ))}
        </ul>

        {/* Center divider icon */}
        <div 
          className={`absolute ${isPortrait ? 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' : 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2'} bg-white p-2 rounded-full shadow-lg border-4`}
          style={{ borderColor: palette.accent }}
        >
          <RefreshCw size={24} style={{ color: palette.accent }} />
        </div>
      </div>

      {/* Overlay Header */}
      <div className="absolute top-0 left-0 w-full p-4 text-center pointer-events-none" style={{ marginTop: isPortrait ? '2%' : '0' }}>
        <div 
          className="inline-block px-4 py-2 bg-white shadow-md rounded-b-xl"
        >
          <h1 
            className="font-black uppercase"
            style={{ 
              color: palette.primary, 
              fontSize: `${1.25 * (styleSettings.headerFontSize / 100)}rem` 
            }}
          >
            💊 {headerLabel}
          </h1>
        </div>
      </div>

      {/* Overlay Footer */}
      <div 
        className="absolute bottom-0 left-0 w-full p-2 text-center font-bold uppercase bg-black/20 backdrop-blur-sm text-white"
        style={{ 
          marginBottom: isPortrait ? '2%' : '0',
          fontSize: `${0.625 * (styleSettings.footerFontSize / 100)}rem`
        }}
      >
        {showProfession ? `${professionTitle} • ` : ''}{pharmacistName}
      </div>
    </div>
  );
};
