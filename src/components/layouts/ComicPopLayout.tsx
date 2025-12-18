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
      <div className="flex items-start gap-3 mb-3">
        {/* Character */}
        <div 
          className="w-16 h-16 rounded-full flex items-center justify-center text-3xl border-4 flex-shrink-0"
          style={{ 
            backgroundColor: palette.accent,
            borderColor: palette.text
          }}
        >
          {topic.icon}
        </div>
        
        {/* Speech bubble */}
        <div 
          className="flex-1 p-3 rounded-2xl relative border-3"
          style={{ 
            backgroundColor: palette.background,
            border: `3px solid ${palette.text}`
          }}
        >
          <div 
            className="absolute -left-3 top-4 w-4 h-4 transform rotate-45 border-l-3 border-b-3"
            style={{ 
              backgroundColor: palette.background,
              borderColor: palette.text
            }}
          />
          <h1 
            className="text-lg font-black leading-tight"
            style={{ color: palette.primary }}
          >
            {topic.title}
          </h1>
        </div>
      </div>

      {/* Subtitle banner */}
      <div 
        className="px-4 py-2 transform -rotate-1 mb-4 border-3"
        style={{ 
          backgroundColor: palette.secondary,
          borderColor: palette.text
        }}
      >
        <p className="text-xs font-bold text-center" style={{ color: palette.background }}>
          ⚡ {topic.subtitle.toUpperCase()} ⚡
        </p>
      </div>

      {/* Comic panels */}
      <div className="flex-1 grid grid-cols-2 gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className={`p-3 border-3 flex flex-col justify-center ${index === 2 ? 'col-span-2' : ''}`}
            style={{ 
              backgroundColor: index % 2 === 0 ? palette.accent : palette.background,
              borderColor: palette.text,
              transform: `rotate(${index % 2 === 0 ? -1 : 1}deg)`
            }}
          >
            <div 
              className="text-lg font-black mb-1"
              style={{ color: palette.primary }}
            >
              #{index + 1}
            </div>
            <p className="text-xs font-semibold leading-snug">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-3 p-2 border-3 flex items-center justify-between"
        style={{ 
          backgroundColor: palette.primary,
          borderColor: palette.text
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">💊</span>
          <div>
            <p className="text-[10px] opacity-80" style={{ color: palette.background }}>Apoteker</p>
            <p className="text-xs font-black" style={{ color: palette.background }}>{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded text-[10px] font-black transform rotate-3"
          style={{ backgroundColor: palette.secondary, color: palette.text }}
        >
          POW!
        </div>
      </div>
    </div>
  );
};
