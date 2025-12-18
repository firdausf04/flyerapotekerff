import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const ModernCardLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-6 flex flex-col"
      style={{ backgroundColor: palette.accent, color: palette.text }}
    >
      {/* Main Card */}
      <div 
        className="flex-1 rounded-2xl p-5 flex flex-col shadow-lg"
        style={{ backgroundColor: palette.background }}
      >
        {/* Icon */}
        <div 
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4"
          style={{ backgroundColor: palette.accent }}
        >
          {topic.icon}
        </div>

        {/* Title */}
        <h1 
          className="text-xl font-bold mb-1"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-xs opacity-70 mb-4">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 space-y-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-2 p-2 rounded-lg"
              style={{ backgroundColor: palette.accent + '40' }}
            >
              <span 
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5"
                style={{ backgroundColor: palette.primary, color: palette.background }}
              >
                ✓
              </span>
              <p className="text-xs leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: palette.primary, color: palette.background }}
          >
            <span className="text-lg">💊</span>
          </div>
          <div>
            <p className="text-[10px] opacity-60">Informasi dari</p>
            <p className="text-xs font-bold">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-3 py-1.5 rounded-full text-[10px] font-semibold"
          style={{ backgroundColor: palette.primary, color: palette.background }}
        >
          Apoteker Anda
        </div>
      </div>
    </div>
  );
};
