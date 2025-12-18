import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ModernCardLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col"
      style={{ backgroundColor: palette.accent, color: palette.text }}
    >
      {/* Main Card */}
      <div 
        className="flex-1 rounded-xl p-4 flex flex-col shadow-lg"
        style={{ backgroundColor: palette.background }}
      >
        {/* Icon & Title */}
        <div className="flex items-center gap-3 mb-2">
          <div 
            className="w-12 h-12 rounded-xl text-2xl relative"
            style={{ 
              backgroundColor: palette.accent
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
          <div>
            <h1 
              className="text-xl font-bold"
              style={{ color: palette.primary }}
            >
              {topic.title}
            </h1>
            <p className="text-sm opacity-70">{topic.subtitle}</p>
          </div>
        </div>

        {/* Tips */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-2 p-2 rounded-lg"
              style={{ backgroundColor: palette.accent + '40' }}
            >
              <span 
                className="w-5 h-5 rounded-full text-xs font-bold flex-shrink-0 mt-0.5 relative"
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
                  ✓
                </span>
              </span>
              <p className="text-base leading-snug">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div 
            className="w-9 h-9 rounded-full text-lg relative"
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
              💊
            </span>
          </div>
          <div>
            <p className="text-xs opacity-60">Informasi dari</p>
            <p className="text-sm font-bold">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-3 py-1 rounded-full text-xs font-semibold"
          style={{ backgroundColor: palette.primary, color: palette.background }}
        >
          Apoteker Anda
        </div>
      </div>
    </div>
  );
};
