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
          boxShadow: '4px 4px 0 rgba(0,0,0,0.1)',
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, #E5E5E5 28px)'
        }}
      >
        {/* Clip decoration */}
        <div 
          className="absolute -top-2 left-8 w-6 h-8 rounded-b-full"
          style={{ backgroundColor: palette.primary }}
        />

        {/* Header stamp */}
        <div className="flex items-start justify-between mb-4">
          <div 
            className="px-3 py-2 rounded border-2 border-dashed transform -rotate-2"
            style={{ borderColor: palette.primary, color: palette.primary }}
          >
            <span className="text-lg mr-1">{topic.icon}</span>
            <span className="text-xs font-bold">CATATAN SEHAT</span>
          </div>
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center text-lg border-2 transform rotate-6"
            style={{ borderColor: palette.secondary, color: palette.secondary }}
          >
            Rx
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-xl font-bold mb-1 underline decoration-wavy decoration-2"
          style={{ color: palette.primary, textDecorationColor: palette.secondary }}
        >
          {topic.title}
        </h1>
        <p className="text-xs italic opacity-70 mb-4">{topic.subtitle}</p>

        {/* Tips as checklist */}
        <div className="flex-1 space-y-3">
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex items-start gap-3">
              <div 
                className="w-5 h-5 rounded border-2 flex items-center justify-center text-xs flex-shrink-0 mt-0.5"
                style={{ borderColor: palette.primary, color: palette.primary }}
              >
                ✓
              </div>
              <p className="text-xs leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>

        {/* Signature area */}
        <div 
          className="mt-4 pt-3 border-t-2 border-dashed"
          style={{ borderColor: palette.accent }}
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] opacity-50">Dibuat oleh:</p>
              <p 
                className="text-sm font-bold italic"
                style={{ fontFamily: 'cursive', color: palette.primary }}
              >
                {pharmacistName}
              </p>
              <p className="text-[10px] opacity-50">Apoteker</p>
            </div>
            <div 
              className="px-3 py-1 rounded text-[10px] font-bold transform rotate-3"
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
