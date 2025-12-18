import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ModernGridLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div 
          className="px-2 py-1 rounded-full text-[10px] font-semibold"
          style={{ backgroundColor: palette.primary, color: palette.background }}
        >
          💊 Info Kesehatan
        </div>
        <span className="text-xl">{topic.icon}</span>
      </div>

      {/* Main Title */}
      <h1 
        className="text-lg font-bold mb-1 leading-tight"
        style={{ color: palette.primary }}
      >
        {topic.title}
      </h1>
      <p className="text-[10px] mb-2 opacity-80">{topic.subtitle}</p>

      {/* Tips Grid (fills remaining height) */}
      <div className="flex-1 grid grid-cols-2 grid-rows-3 gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className={
              "p-3 rounded-xl flex flex-col justify-center " +
              (index === topic.tips.length - 1 ? 'col-span-2' : '')
            }
            style={{ backgroundColor: palette.accent }}
          >
            <div 
              className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mb-1"
              style={{ backgroundColor: palette.primary, color: palette.background }}
            >
              {index + 1}
            </div>
            <p className="text-[10px] leading-snug">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-2 pt-2 border-t flex items-center justify-between"
        style={{ borderColor: palette.accent }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
            style={{ backgroundColor: palette.secondary, color: palette.background }}
          >
            👨‍⚕️
          </div>
          <div>
            <p className="text-[8px] opacity-60">Apoteker</p>
            <p className="text-[10px] font-semibold">{pharmacistName}</p>
          </div>
        </div>
        <p className="text-[8px] opacity-60">Konsultasikan dengan ahli</p>
      </div>
    </div>
  );
};
