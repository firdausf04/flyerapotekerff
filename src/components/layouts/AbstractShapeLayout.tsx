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
      <div className="relative z-10 w-full h-full p-5 flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div 
            className="w-12 h-12 rounded-full text-2xl shadow-lg relative"
            style={{ 
              backgroundColor: palette.background, 
              border: `2px solid ${palette.primary}`
            }}
          >
            <span style={{ 
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}>
              {topic.icon}
            </span>
          </div>
          <div 
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{ backgroundColor: palette.primary, color: palette.background }}
          >
            Tips Kesehatan
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-2xl font-bold mb-1"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-sm opacity-70 mb-3">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-3 p-3 rounded-xl backdrop-blur-sm"
              style={{ backgroundColor: palette.accent + '80' }}
            >
              <div 
                className="w-6 h-6 rounded text-sm font-bold flex-shrink-0 relative"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background
                }}
              >
                <span style={{ 
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}>
                  {index + 1}
                </span>
              </div>
              <p className="text-base leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-3 p-3 rounded-xl flex items-center justify-between"
          style={{ backgroundColor: palette.accent }}
        >
          <div>
            <p className="text-xs opacity-60">Apoteker</p>
            <p className="text-sm font-bold">{pharmacistName}</p>
          </div>
          <p className="text-xs opacity-60">Konsultasikan dengan ahli ✨</p>
        </div>
      </div>
    </div>
  );
};
