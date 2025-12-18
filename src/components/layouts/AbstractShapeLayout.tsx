import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const AbstractShapeLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full relative overflow-hidden"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Abstract shapes */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="none">
        <ellipse cx="350" cy="50" rx="150" ry="100" fill={palette.accent} opacity="0.6" />
        <ellipse cx="50" cy="350" rx="120" ry="80" fill={palette.secondary} opacity="0.3" />
        <path 
          d="M0,300 Q100,250 200,300 T400,250 L400,400 L0,400 Z" 
          fill={palette.primary} 
          opacity="0.1"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 w-full h-full p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div 
            className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg"
            style={{ backgroundColor: palette.background, border: `3px solid ${palette.primary}` }}
          >
            {topic.icon}
          </div>
          <div 
            className="px-3 py-1 rounded-full text-[10px] font-semibold"
            style={{ backgroundColor: palette.primary, color: palette.background }}
          >
            Tips Kesehatan
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-2xl font-bold mb-2"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-xs opacity-70 mb-6">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 space-y-3">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-3 rounded-xl backdrop-blur-sm"
              style={{ backgroundColor: palette.accent + '80' }}
            >
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background,
                  transform: `rotate(${index * 5 - 5}deg)`
                }}
              >
                {index + 1}
              </div>
              <p className="text-xs leading-relaxed pt-1">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-4 p-3 rounded-xl flex items-center justify-between"
          style={{ backgroundColor: palette.accent }}
        >
          <div>
            <p className="text-[10px] opacity-60">Apoteker</p>
            <p className="text-sm font-bold">{pharmacistName}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] opacity-60">Selalu konsultasi</p>
            <p className="text-xs font-semibold" style={{ color: palette.primary }}>dengan ahli ✨</p>
          </div>
        </div>
      </div>
    </div>
  );
};
