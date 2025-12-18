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
        className="w-1/2 p-5 flex flex-col justify-between"
        style={{ backgroundColor: palette.primary, color: palette.background }}
      >
        <div>
          <div className="text-4xl mb-4">{topic.icon}</div>
          <h1 className="text-lg font-bold leading-tight mb-2">
            {topic.title}
          </h1>
          <p className="text-[10px] opacity-80">{topic.subtitle}</p>
        </div>

        <div>
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-2"
            style={{ backgroundColor: `${palette.background}20` }}
          >
            💊
          </div>
          <p className="text-[10px] opacity-60">Apoteker</p>
          <p className="text-xs font-bold">{pharmacistName}</p>
        </div>
      </div>

      {/* Right side */}
      <div 
        className="w-1/2 p-5 flex flex-col"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <div 
          className="px-3 py-1 rounded-full text-[10px] font-semibold self-start mb-4"
          style={{ backgroundColor: palette.accent, color: palette.primary }}
        >
          Tips Penting
        </div>

        <div className="flex-1 space-y-4">
          {topic.tips.map((tip, index) => (
            <div key={index} className="flex gap-3">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{ backgroundColor: palette.accent, color: palette.primary }}
              >
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="text-xs leading-relaxed">{tip}</p>
                {index < topic.tips.length - 1 && (
                  <div 
                    className="mt-3 h-px"
                    style={{ backgroundColor: palette.accent }}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <div 
          className="mt-4 p-3 rounded-lg text-center"
          style={{ backgroundColor: palette.accent }}
        >
          <p className="text-[10px]" style={{ color: palette.primary }}>
            Selalu konsultasikan dengan apoteker Anda ✨
          </p>
        </div>
      </div>
    </div>
  );
};
