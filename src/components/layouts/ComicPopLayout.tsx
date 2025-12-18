import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ComicPopLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-3 flex flex-col"
      style={{ 
        backgroundColor: palette.background, 
        color: palette.text,
        backgroundImage: `radial-gradient(${palette.accent} 1px, transparent 1px)`,
        backgroundSize: '6px 6px'
      }}
    >
      {/* Comic header */}
      <div className="flex items-start gap-2 mb-2">
        {/* Character */}
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center text-2xl border-3 flex-shrink-0"
          style={{ 
            backgroundColor: palette.accent,
            borderColor: palette.text
          }}
        >
          {topic.icon}
        </div>
        
        {/* Speech bubble */}
        <div 
          className="flex-1 p-2 rounded-xl relative border-2"
          style={{ 
            backgroundColor: palette.background,
            border: `2px solid ${palette.text}`
          }}
        >
          <h1 
            className="text-sm font-black leading-tight"
            style={{ color: palette.primary }}
          >
            {topic.title}
          </h1>
          <p className="text-[8px] opacity-70">{topic.subtitle}</p>
        </div>
      </div>

      {/* Tips list */}
      <div className="flex-1 space-y-1.5">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="p-2 border-2 flex items-start gap-2"
            style={{ 
              backgroundColor: index % 2 === 0 ? palette.accent : palette.background,
              borderColor: palette.text,
              transform: `rotate(${index % 2 === 0 ? -0.5 : 0.5}deg)`
            }}
          >
            <div 
              className="text-sm font-black flex-shrink-0"
              style={{ color: palette.primary }}
            >
              #{index + 1}
            </div>
            <p className="text-[10px] font-semibold leading-snug">{tip}</p>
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
          <span className="text-lg">💊</span>
          <div>
            <p className="text-[8px] opacity-80" style={{ color: palette.background }}>Apoteker</p>
            <p className="text-[10px] font-black" style={{ color: palette.background }}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded text-[8px] font-black"
          style={{ backgroundColor: palette.secondary, color: palette.text }}
        >
          POW!
        </div>
      </div>
    </div>
  );
};
