import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const SplitScreenLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div className="w-full h-full flex">
      {/* Left side */}
      <div 
        className="w-2/5 p-4 flex flex-col justify-between"
        style={{ backgroundColor: palette.primary, color: palette.background }}
      >
        <div>
          <div className="text-3xl mb-2">{topic.icon}</div>
          <h1 className="text-base font-bold leading-tight mb-1">
            {topic.title}
          </h1>
          <p className="text-[8px] opacity-80">{topic.subtitle}</p>
        </div>

        <div>
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl mb-1"
            style={{ backgroundColor: `${palette.background}20` }}
          >
            💊
          </div>
          <p className="text-[8px] opacity-60">Apoteker</p>
          <p className="text-[10px] font-bold">{pharmacistName}</p>
        </div>
      </div>

      {/* Right side */}
      <div 
        className="w-3/5 p-4 flex flex-col"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <div 
          className="px-2 py-1 rounded-full text-[8px] font-semibold self-start mb-2"
          style={{ backgroundColor: palette.accent, color: palette.primary }}
        >
          Tips Penting
        </div>

        <div className="flex-1 space-y-1.5">
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex gap-2">
              <div 
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                style={{ backgroundColor: palette.accent, color: palette.primary }}
              >
                {index + 1}
              </div>
              <p className="text-[10px] leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        <div 
          className="mt-2 p-2 rounded-lg text-center"
          style={{ backgroundColor: palette.accent }}
        >
          <p className="text-[8px]" style={{ color: palette.primary }}>
            Konsultasikan dengan apoteker ✨
          </p>
        </div>
      </div>
    </div>
  );
};
