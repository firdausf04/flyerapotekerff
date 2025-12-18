import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ModernCardLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col"
      style={{ backgroundColor: palette.accent, color: palette.text }}
    >
      {/* Main Card */}
      <div 
        className="flex-1 rounded-xl p-4 flex flex-col shadow-lg"
        style={{ backgroundColor: palette.background }}
      >
        {/* Icon */}
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-2"
          style={{ backgroundColor: palette.accent }}
        >
          {topic.icon}
        </div>

        {/* Title */}
        <h1 
          className="text-lg font-bold mb-0.5"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-[10px] opacity-70 mb-2">{topic.subtitle}</p>

        {/* Tips (fills remaining height) */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-2 p-2 rounded-lg"
              style={{ backgroundColor: palette.accent + '40' }}
            >
              <span 
                className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold flex-shrink-0 mt-0.5"
                style={{ backgroundColor: palette.primary, color: palette.background }}
              >
                ✓
              </span>
              <p className="text-[10px] leading-snug">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: palette.primary, color: palette.background }}
          >
            <span className="text-sm">💊</span>
          </div>
          <div>
            <p className="text-[8px] opacity-60">Informasi dari</p>
            <p className="text-[10px] font-bold">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded-full text-[8px] font-semibold"
          style={{ backgroundColor: palette.primary, color: palette.background }}
        >
          Apoteker Anda
        </div>
      </div>
    </div>
  );
};
