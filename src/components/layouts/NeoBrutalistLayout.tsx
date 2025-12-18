import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const NeoBrutalistLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-3 flex flex-col"
      style={{ backgroundColor: palette.accent, color: palette.text }}
    >
      {/* Brutal header */}
      <div 
        className="p-3 mb-2 border-3"
        style={{ 
          backgroundColor: palette.primary,
          borderColor: palette.text,
          boxShadow: `4px 4px 0 ${palette.text}`
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-2xl">{topic.icon}</span>
          <span 
            className="text-[8px] font-black px-2 py-0.5"
            style={{ backgroundColor: palette.secondary, color: palette.text }}
          >
            ⚠️ PENTING
          </span>
        </div>
        <h1 
          className="text-base font-black mt-1 uppercase tracking-tight"
          style={{ color: palette.background }}
        >
          {topic.title}
        </h1>
      </div>

      {/* Subtitle */}
      <div 
        className="px-2 py-1 mb-2 border-l-4"
        style={{ borderColor: palette.primary }}
      >
        <p className="text-[10px] font-bold">{topic.subtitle}</p>
      </div>

      {/* Tips - Brutal boxes */}
      <div className="flex-1 space-y-1.5">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex items-start gap-2 p-2 border-2"
            style={{ 
              backgroundColor: palette.background,
              borderColor: palette.text,
              boxShadow: `3px 3px 0 ${palette.text}`
            }}
          >
            <div 
              className="w-6 h-6 flex items-center justify-center font-black text-sm flex-shrink-0 border-2"
              style={{ 
                backgroundColor: palette.secondary,
                borderColor: palette.text
              }}
            >
              {index + 1}
            </div>
            <p className="text-[10px] font-semibold leading-snug">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-2 p-2 border-3 flex items-center justify-between"
        style={{ 
          backgroundColor: palette.text,
          borderColor: palette.text
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 flex items-center justify-center text-sm font-black border-2"
            style={{ 
              backgroundColor: palette.secondary,
              borderColor: palette.background
            }}
          >
            💊
          </div>
          <div style={{ color: palette.background }}>
            <p className="text-[8px] font-bold opacity-80">APOTEKER</p>
            <p className="text-[10px] font-black">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-0.5 font-black text-[8px] border-2"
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
