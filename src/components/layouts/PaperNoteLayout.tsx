import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const PaperNoteLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4"
      style={{ backgroundColor: palette.accent }}
    >
      {/* Paper effect */}
      <div 
        className="w-full h-full rounded-lg p-5 flex flex-col relative"
        style={{ 
          backgroundColor: '#FFFEF5',
          color: palette.text,
          boxShadow: '3px 3px 0 rgba(0,0,0,0.1)',
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #E5E5E5 28px)'
        }}
      >
        {/* Clip decoration */}
        <div 
          className="absolute -top-1 left-6 w-6 h-7 rounded-b-full"
          style={{ backgroundColor: palette.primary }}
        />

        {/* Header stamp */}
        <div className="flex items-start justify-between mb-2">
          <div 
            className="px-3 py-1 rounded border-2 border-dashed transform -rotate-2"
            style={{ borderColor: palette.primary, color: palette.primary }}
          >
            <span className="text-xl mr-1">{topic.icon}</span>
            <span className="text-sm font-bold">CATATAN</span>
          </div>
          <div 
            className="w-10 h-10 rounded-full text-lg border-2 relative"
            style={{ 
              borderColor: palette.secondary, 
              color: palette.secondary
            }}
          >
            <span style={{ 
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}>
              Rx
            </span>
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-xl font-bold mb-0.5 underline decoration-wavy decoration-1"
          style={{ color: palette.primary, textDecorationColor: palette.secondary }}
        >
          {topic.title}
        </h1>
        <p className="text-sm italic opacity-70 mb-3">{topic.subtitle}</p>

        {/* Tips as checklist */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex-1 flex items-start gap-3">
              <div 
                className="w-5 h-5 rounded border-2 text-xs flex-shrink-0 mt-0.5 relative"
                style={{ 
                  borderColor: palette.primary, 
                  color: palette.primary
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
              </div>
              <p className="text-base leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        {/* Signature area */}
        <div 
          className="mt-3 pt-2 border-t-2 border-dashed"
          style={{ borderColor: palette.accent }}
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs opacity-50">Dibuat oleh:</p>
              <p 
                className="text-base font-bold italic"
                style={{ fontFamily: 'cursive', color: palette.primary }}
              >
                {pharmacistName}
              </p>
            </div>
            <div 
              className="px-3 py-1 rounded text-xs font-bold"
              style={{ backgroundColor: palette.secondary, color: palette.background }}
            >
              💊 APOTEK
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
