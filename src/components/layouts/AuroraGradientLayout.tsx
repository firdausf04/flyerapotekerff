import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const AuroraGradientLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-6 flex flex-col relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${palette.background} 0%, ${palette.accent} 50%, ${palette.secondary}40 100%)`,
        color: palette.text
      }}
    >
      {/* Aurora blobs */}
      <div 
        className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: palette.primary }}
      />
      <div 
        className="absolute bottom-0 left-0 w-40 h-40 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.secondary }}
      />
      <div 
        className="absolute top-1/2 left-1/2 w-32 h-32 rounded-full blur-2xl opacity-20 transform -translate-x-1/2 -translate-y-1/2"
        style={{ backgroundColor: palette.primary }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl backdrop-blur-md"
            style={{ backgroundColor: `${palette.background}90` }}
          >
            {topic.icon}
          </div>
          <div 
            className="px-3 py-1 rounded-full text-[10px] font-semibold backdrop-blur-sm"
            style={{ backgroundColor: `${palette.primary}20`, color: palette.primary }}
          >
            ✨ Tips Kesehatan
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-2xl font-bold mb-2"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-xs opacity-70 mb-6">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 space-y-3">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-3 rounded-2xl backdrop-blur-md"
              style={{ backgroundColor: `${palette.background}70` }}
            >
              <div 
                className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  color: palette.background
                }}
              >
                {index + 1}
              </div>
              <p className="text-xs leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-4 p-4 rounded-2xl backdrop-blur-md flex items-center justify-between"
          style={{ backgroundColor: `${palette.background}80` }}
        >
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ 
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})` 
              }}
            >
              <span className="text-lg">💊</span>
            </div>
            <div>
              <p className="text-[10px] opacity-50">Apoteker Anda</p>
              <p className="text-sm font-bold">{pharmacistName}</p>
            </div>
          </div>
          <div 
            className="text-right text-[10px] opacity-60"
          >
            Konsultasikan<br/>dengan ahli
          </div>
        </div>
      </div>
    </div>
  );
};
