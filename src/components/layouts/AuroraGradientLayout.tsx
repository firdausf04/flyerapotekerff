import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const AuroraGradientLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-5 flex flex-col relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${palette.background} 0%, ${palette.accent} 50%, ${palette.secondary}40 100%)`,
        color: palette.text
      }}
    >
      {/* Aurora blobs */}
      <div 
        className="absolute top-0 right-0 w-36 h-36 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: palette.primary }}
      />
      <div 
        className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: palette.secondary }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
          <div 
            className="w-12 h-12 rounded-xl text-2xl backdrop-blur-md relative"
            style={{ 
              backgroundColor: `${palette.background}90`
            }}
          >
            <span style={{ 
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}>
              {topic.icon}
            </span>
          </div>
          <div 
            className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm"
            style={{ backgroundColor: `${palette.primary}20`, color: palette.primary }}
          >
            ✨ Tips Kesehatan
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-2xl font-bold mb-1"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-sm opacity-70 mb-3">{topic.subtitle}</p>

        {/* Tips */}
        <div className="flex-1 flex flex-col gap-2">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex-1 flex items-start gap-3 p-3 rounded-xl backdrop-blur-md"
              style={{ backgroundColor: `${palette.background}70` }}
            >
              <div 
                className="w-6 h-6 rounded text-sm font-bold flex-shrink-0 relative"
                style={{ 
                  background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`,
                  color: palette.background
                }}
              >
                <span style={{ 
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}>
                  {index + 1}
                </span>
              </div>
              <p className="text-base leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div 
          className="mt-3 p-3 rounded-xl backdrop-blur-md flex items-center justify-between"
          style={{ backgroundColor: `${palette.background}80` }}
        >
          <div className="flex items-center gap-2">
            <div 
              className="w-9 h-9 rounded-lg text-lg relative"
              style={{ 
                background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})`
              }}
            >
              <span style={{ 
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)'
              }}>
                💊
              </span>
            </div>
            <div>
              <p className="text-xs opacity-50">Apoteker Anda</p>
              <p className="text-sm font-bold">{pharmacistName}</p>
            </div>
          </div>
          <p className="text-xs opacity-60">Konsultasikan dengan ahli</p>
        </div>
      </div>
    </div>
  );
};
