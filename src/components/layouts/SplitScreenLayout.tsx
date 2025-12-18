import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const SplitScreenLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div className="w-full h-full flex">
      {/* Left side */}
      <div 
        className="w-2/5 p-5 flex flex-col justify-between"
        style={{ backgroundColor: palette.primary, color: palette.background }}
      >
        <div>
          <div className="text-4xl mb-3">{topic.icon}</div>
          <h1 className="text-xl font-bold leading-tight mb-2">
            {topic.title}
          </h1>
          <p className="text-sm opacity-80">{topic.subtitle}</p>
        </div>

        <div>
          <div 
            className="w-11 h-11 rounded-full text-2xl mb-2 relative"
            style={{ 
              backgroundColor: `${palette.background}20`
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
          <p className="text-xs opacity-60">Apoteker</p>
          <p className="text-sm font-bold">{pharmacistName}</p>
        </div>
      </div>

      {/* Right side */}
      <div 
        className="w-3/5 p-5 flex flex-col"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <div 
          className="px-3 py-1 rounded-full text-xs font-semibold self-start mb-3"
          style={{ backgroundColor: palette.accent, color: palette.primary }}
        >
          Tips Penting
        </div>

        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex-1 flex gap-3">
              <div 
                className="w-6 h-6 rounded-full text-sm font-bold flex-shrink-0 relative"
                style={{ 
                  backgroundColor: palette.accent, 
                  color: palette.primary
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

        <div 
          className="mt-3 p-2 rounded-lg text-center"
          style={{ backgroundColor: palette.accent }}
        >
          <p className="text-sm" style={{ color: palette.primary }}>
            Konsultasikan dengan apoteker ✨
          </p>
        </div>
      </div>
    </div>
  );
};
