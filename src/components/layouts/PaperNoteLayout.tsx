import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const PaperNoteLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-3"
      style={{ backgroundColor: palette.accent }}
    >
      {/* Paper effect */}
      <div 
        className="w-full h-full rounded-lg p-4 flex flex-col relative"
        style={{ 
          backgroundColor: '#FFFEF5',
          color: palette.text,
          boxShadow: '3px 3px 0 rgba(0,0,0,0.1)',
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 22px, #E5E5E5 23px)'
        }}
      >
        {/* Clip decoration */}
        <div 
          className="absolute -top-1 left-6 w-5 h-6 rounded-b-full"
          style={{ backgroundColor: palette.primary }}
        />

        {/* Header stamp */}
        <div className="flex items-start justify-between mb-2">
          <div 
            className="px-2 py-1 rounded border-2 border-dashed transform -rotate-2"
            style={{ borderColor: palette.primary, color: palette.primary }}
          >
            <span className="text-base mr-1">{topic.icon}</span>
            <span className="text-[10px] font-bold">CATATAN</span>
          </div>
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm border-2"
            style={{ borderColor: palette.secondary, color: palette.secondary }}
          >
            Rx
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-base font-bold mb-0.5 underline decoration-wavy decoration-1"
          style={{ color: palette.primary, textDecorationColor: palette.secondary }}
        >
          {topic.title}
        </h1>
        <p className="text-[10px] italic opacity-70 mb-2">{topic.subtitle}</p>

        {/* Tips as checklist */}
        <div className="flex-1 space-y-1.5">
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex items-start gap-2">
              <div 
                className="w-4 h-4 rounded border-2 flex items-center justify-center text-[8px] flex-shrink-0 mt-0.5"
                style={{ borderColor: palette.primary, color: palette.primary }}
              >
                ✓
              </div>
              <p className="text-[10px] leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        {/* Signature area */}
        <div 
          className="mt-2 pt-2 border-t-2 border-dashed"
          style={{ borderColor: palette.accent }}
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[8px] opacity-50">Dibuat oleh:</p>
              <p 
                className="text-xs font-bold italic"
                style={{ fontFamily: 'cursive', color: palette.primary }}
              >
                {pharmacistName}
              </p>
            </div>
            <div 
              className="px-2 py-1 rounded text-[8px] font-bold"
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
