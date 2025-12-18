import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const NeonGlowLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col relative overflow-hidden"
      style={{ backgroundColor: '#0A0A0F', color: '#FFFFFF' }}
    >
      {/* Glow effects */}
      <div 
        className="absolute top-5 right-5 w-24 h-24 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.primary }}
      />
      <div 
        className="absolute bottom-10 left-5 w-20 h-20 rounded-full blur-2xl opacity-20"
        style={{ backgroundColor: palette.secondary }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div 
            className="px-3 py-1 rounded-full text-[10px] font-bold border"
            style={{ 
              borderColor: palette.primary,
              color: palette.primary,
              boxShadow: `0 0 15px ${palette.primary}40`
            }}
          >
            ⚡ HEALTH TIPS
          </div>
          <div 
            className="text-2xl"
            style={{ filter: `drop-shadow(0 0 8px ${palette.secondary})` }}
          >
            {topic.icon}
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-lg font-bold mb-1"
          style={{ 
            color: palette.primary,
            textShadow: `0 0 20px ${palette.primary}60`
          }}
        >
          {topic.title}
        </h1>
        <p className="text-[10px] opacity-60 mb-3">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 space-y-1.5">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-2 p-2 rounded-lg border"
              style={{ 
                borderColor: `${palette.primary}30`,
                backgroundColor: `${palette.primary}08`
              }}
            >
              <div 
                className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                style={{ 
                  backgroundColor: palette.primary,
                  color: '#0A0A0F',
                  boxShadow: `0 0 10px ${palette.primary}80`
                }}
              >
                {index + 1}
              </div>
              <p className="text-[10px] leading-snug opacity-90">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-2 p-2 rounded-lg border flex items-center justify-between"
          style={{ borderColor: `${palette.secondary}40` }}
        >
          <div>
            <p className="text-[8px] opacity-40">YOUR PHARMACIST</p>
            <p 
              className="text-[10px] font-bold"
              style={{ color: palette.secondary, textShadow: `0 0 8px ${palette.secondary}60` }}
            >
              {pharmacistName}
            </p>
          </div>
          <div 
            className="px-2 py-1 rounded-full text-[8px] font-bold"
            style={{ 
              backgroundColor: palette.secondary,
              color: '#0A0A0F',
              boxShadow: `0 0 15px ${palette.secondary}60`
            }}
          >
            💊 TRUSTED
          </div>
        </div>
      </div>
    </div>
  );
};
