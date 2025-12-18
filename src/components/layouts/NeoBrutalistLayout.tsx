import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const NeoBrutalistLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col"
      style={{ backgroundColor: palette.accent, color: palette.text }}
    >
      {/* Brutal header */}
      <div 
        className="p-4 mb-3 border-4"
        style={{ 
          backgroundColor: palette.primary,
          borderColor: palette.text,
          boxShadow: `6px 6px 0 ${palette.text}`
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-3xl">{topic.icon}</span>
          <span 
            className="text-xs font-black px-2 py-1"
            style={{ backgroundColor: palette.secondary, color: palette.text }}
          >
            ⚠️ PENTING
          </span>
        </div>
        <h1 
          className="text-xl font-black mt-2 uppercase tracking-tight"
          style={{ color: palette.background }}
        >
          {topic.title}
        </h1>
      </div>

      {/* Subtitle */}
      <div 
        className="px-3 py-2 mb-3 border-l-4"
        style={{ borderColor: palette.primary }}
      >
        <p className="text-xs font-bold">{topic.subtitle}</p>
      </div>

      {/* Tips - Brutal boxes */}
      <div className="flex-1 space-y-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 border-3"
            style={{ 
              backgroundColor: palette.background,
              borderColor: palette.text,
              boxShadow: `4px 4px 0 ${palette.text}`
            }}
          >
            <div 
              className="w-8 h-8 flex items-center justify-center font-black text-lg flex-shrink-0 border-2"
              style={{ 
                backgroundColor: palette.secondary,
                borderColor: palette.text
              }}
            >
              {index + 1}
            </div>
            <p className="text-xs font-semibold leading-relaxed pt-1">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-3 p-3 border-4 flex items-center justify-between"
        style={{ 
          backgroundColor: palette.text,
          borderColor: palette.text
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-10 h-10 flex items-center justify-center text-lg font-black border-2"
            style={{ 
              backgroundColor: palette.secondary,
              borderColor: palette.background
            }}
          >
            💊
          </div>
          <div style={{ color: palette.background }}>
            <p className="text-[10px] font-bold opacity-80">APOTEKER</p>
            <p className="text-sm font-black">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-3 py-1 font-black text-xs border-2 transform -rotate-2"
          style={{ 
            backgroundColor: palette.primary,
            borderColor: palette.background,
            color: palette.background
          }}
        >
          TRUST ME!
        </div>
      </div>
    </div>
  );
};
