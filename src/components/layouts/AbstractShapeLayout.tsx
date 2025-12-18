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
        <ellipse cx="350" cy="50" rx="120" ry="80" fill={palette.accent} opacity="0.6" />
        <ellipse cx="50" cy="350" rx="100" ry="60" fill={palette.secondary} opacity="0.3" />
      </svg>

      {/* Content */}
      <div className="relative z-10 w-full h-full p-4 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg"
            style={{ backgroundColor: palette.background, border: `2px solid ${palette.primary}` }}
          >
            {topic.icon}
          </div>
          <div 
            className="px-2 py-1 rounded-full text-[8px] font-semibold"
            style={{ backgroundColor: palette.primary, color: palette.background }}
          >
            Tips Kesehatan
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-lg font-bold mb-1"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-[10px] opacity-70 mb-3">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 space-y-1.5">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-2 p-2 rounded-lg backdrop-blur-sm"
              style={{ backgroundColor: palette.accent + '80' }}
            >
              <div 
                className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                style={{ backgroundColor: palette.primary, color: palette.background }}
              >
                {index + 1}
              </div>
              <p className="text-[10px] leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-2 p-2 rounded-lg flex items-center justify-between"
          style={{ backgroundColor: palette.accent }}
        >
          <div>
            <p className="text-[8px] opacity-60">Apoteker</p>
            <p className="text-[10px] font-bold">{pharmacistName}</p>
          </div>
          <p className="text-[8px] opacity-60">Konsultasikan dengan ahli ✨</p>
        </div>
      </div>
    </div>
  );
};
