import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ModernGridLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-5 flex flex-col"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div 
          className="px-3 py-1 rounded-full text-sm font-semibold inline-block"
          style={{ backgroundColor: palette.primary, color: palette.background }}
        >
          💊 Info Kesehatan
        </div>
        <span className="text-2xl leading-none">{topic.icon}</span>
      </div>

      {/* Main Title */}
      <h1 
        className="text-2xl font-bold mb-1 leading-tight"
        style={{ color: palette.primary }}
      >
        {topic.title}
      </h1>
      <p className="text-sm mb-3 opacity-80">{topic.subtitle}</p>

      {/* Tips List */}
      <div className="flex-1 flex flex-col gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 p-3 rounded-xl flex items-start gap-3"
            style={{ backgroundColor: palette.accent }}
          >
            <div 
              className="w-6 h-6 rounded-full text-sm font-bold flex-shrink-0 relative"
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
        className="mt-3 pt-2 border-t flex items-center justify-between"
        style={{ borderColor: palette.accent }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-full text-sm relative"
            style={{ 
              backgroundColor: palette.secondary, 
              color: palette.background
            }}
          >
            <span style={{ 
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}>
              👨‍⚕️
            </span>
          </div>
          <div>
            <p className="text-xs opacity-60">Apoteker</p>
            <p className="text-sm font-semibold">{pharmacistName}</p>
          </div>
        </div>
        <p className="text-xs opacity-60">Konsultasikan dengan ahli</p>
      </div>
    </div>
  );
};
