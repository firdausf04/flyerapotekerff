import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const AuroraGradientLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${palette.background} 0%, ${palette.accent} 50%, ${palette.secondary}40 100%)`,
        color: palette.text
      }}
    >
      {/* Aurora blobs */}
      <div 
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: palette.primary }}
      />
      <div 
        className="absolute bottom-0 left-0 w-28 h-28 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.secondary }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-2 mb-2">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl backdrop-blur-md"
            style={{ backgroundColor: `${palette.background}90` }}
          >
            {topic.icon}
          </div>
          <div 
            className="px-2 py-1 rounded-full text-[8px] font-semibold backdrop-blur-sm"
            style={{ backgroundColor: `${palette.primary}20`, color: palette.primary }}
          >
            ✨ Tips Kesehatan
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-lg font-bold mb-1"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-[10px] opacity-70 mb-3">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 space-y-1.5">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-2 p-2 rounded-xl backdrop-blur-md"
              style={{ backgroundColor: `${palette.background}70` }}
            >
              <div 
                className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  color: palette.background
                }}
              >
                {index + 1}
              </div>
              <p className="text-[10px] leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-2 p-2 rounded-xl backdrop-blur-md flex items-center justify-between"
          style={{ backgroundColor: `${palette.background}80` }}
        >
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})` 
              }}
            >
              <span className="text-sm">💊</span>
            </div>
            <div>
              <p className="text-[8px] opacity-50">Apoteker Anda</p>
              <p className="text-[10px] font-bold">{pharmacistName}</p>
            </div>
          </div>
          <p className="text-[8px] opacity-60">Konsultasikan dengan ahli</p>
        </div>
      </div>
    </div>
  );
};
