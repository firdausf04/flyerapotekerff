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
            className="text-xs font-black px-2 py-0.5"
            style={{ backgroundColor: palette.secondary, color: palette.text }}
          >
            ⚠️ PENTING
          </span>
        </div>
        <h1 
          className="text-xl font-black mt-1 uppercase tracking-tight"
          style={{ color: palette.background }}
        >
          {topic.title}
        </h1>
      </div>

      {/* Subtitle */}
      <div 
        className="px-3 py-1 mb-2 border-l-4"
        style={{ borderColor: palette.primary }}
      >
        <p className="text-sm font-bold">{topic.subtitle}</p>
      </div>

      {/* Tips - Brutal boxes */}
      <div className="flex-1 flex flex-col gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 flex items-start gap-3 p-3 border-2"
            style={{ 
              backgroundColor: palette.background,
              borderColor: palette.text,
              boxShadow: `3px 3px 0 ${palette.text}`
            }}
          >
            <div 
              className="w-7 h-7 font-black text-base flex-shrink-0 border-2 relative"
              style={{ 
                backgroundColor: palette.secondary,
                borderColor: palette.text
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
            <p className="text-base font-semibold leading-snug">{tip}</p>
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
            className="w-9 h-9 text-lg font-black border-2 relative"
            style={{ 
              backgroundColor: palette.secondary,
              borderColor: palette.background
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
          <div style={{ color: palette.background }}>
            <p className="text-xs font-bold opacity-80">APOTEKER</p>
            <p className="text-sm font-black">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 font-black text-xs border-2"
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
