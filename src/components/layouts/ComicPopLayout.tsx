import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ComicPopLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        backgroundImage: `radial-gradient(${palette.accent} 1px, transparent 1px)`,
        backgroundSize: '8px 8px'
      }}
    >
      {/* Comic header */}
      <div className="flex items-start gap-3 mb-2">
        <div 
          className="w-14 h-14 rounded-full text-3xl border-3 flex-shrink-0 relative"
          style={{ 
            backgroundColor: palette.accent,
            borderColor: palette.text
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
          className="flex-1 p-3 rounded-xl relative border-2"
          style={{ 
            backgroundColor: palette.background,
            border: `2px solid ${palette.text}`
          }}
        >
          <h1 
            className="text-lg font-black leading-tight"
            style={{ color: palette.primary }}
          >
            {topic.title}
          </h1>
          <p className="text-sm opacity-70">{topic.subtitle}</p>
        </div>
      </div>

      {/* Tips list */}
      <div className="flex-1 flex flex-col gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 p-3 border-2 flex items-start gap-2"
            style={{ 
              backgroundColor: index % 2 === 0 ? palette.accent : palette.background,
              borderColor: palette.text
            }}
          >
            <div 
              className="text-lg font-black flex-shrink-0"
              style={{ color: palette.primary }}
            >
              #{index + 1}
            </div>
            <p className="text-base font-semibold leading-snug">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-2 p-2 border-2 flex items-center justify-between"
        style={{ 
          backgroundColor: palette.primary,
          borderColor: palette.text
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">💊</span>
          <div>
            <p className="text-xs opacity-80" style={{ color: palette.background }}>Apoteker</p>
            <p className="text-sm font-black" style={{ color: palette.background }}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded text-sm font-black"
          style={{ backgroundColor: palette.secondary, color: palette.text }}
        >
          POW!
        </div>
      </div>
    </div>
  );
};
