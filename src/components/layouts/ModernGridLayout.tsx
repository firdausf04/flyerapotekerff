import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ModernGridLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-6 flex flex-col"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div 
          className="px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ backgroundColor: palette.primary, color: palette.background }}
        >
          💊 Info Kesehatan
        </div>
        <span className="text-2xl">{topic.icon}</span>
      </div>

      {/* Main Title */}
      <h1 
        className="text-2xl font-bold mb-2 leading-tight"
        style={{ color: palette.primary }}
      >
        {topic.title}
      </h1>
      <p className="text-sm mb-4 opacity-80">{topic.subtitle}</p>

      {/* Grid Content */}
      <div className="flex-1 grid grid-cols-2 gap-3">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className={`p-3 rounded-xl flex flex-col justify-center ${index === 2 ? 'col-span-2' : ''}`}
            style={{ backgroundColor: palette.accent }}
          >
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mb-2"
              style={{ backgroundColor: palette.primary, color: palette.background }}
            >
              {index + 1}
            </div>
            <p className="text-xs font-medium leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-4 pt-3 border-t flex items-center justify-between"
        style={{ borderColor: palette.accent }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
            style={{ backgroundColor: palette.secondary, color: palette.background }}
          >
            👨‍⚕️
          </div>
          <div>
            <p className="text-[10px] opacity-60">Apoteker</p>
            <p className="text-xs font-semibold">{pharmacistName}</p>
          </div>
        </div>
        <p className="text-[10px] opacity-60">Konsultasikan dengan ahli</p>
      </div>
    </div>
  );
};
