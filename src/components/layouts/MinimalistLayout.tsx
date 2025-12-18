import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const MinimalistLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-5 flex flex-col"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Header with Icon */}
      <div className="flex items-center gap-3 mb-3">
        <div 
          className="w-14 h-14 rounded-full text-3xl relative"
          style={{ 
            backgroundColor: palette.accent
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
        <div>
          <h1 
            className="text-2xl font-bold tracking-tight"
            style={{ color: palette.primary }}
          >
            {topic.title}
          </h1>
          <p className="text-sm opacity-60">{topic.subtitle}</p>
        </div>
      </div>

      {/* Divider */}
      <div 
        className="w-full h-0.5 rounded-full mb-3"
        style={{ backgroundColor: palette.accent }}
      />

      {/* Tips - Simple list */}
      <div className="flex-1 flex flex-col gap-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex-1 flex items-start gap-3"
          >
            <span 
              className="text-sm font-bold flex-shrink-0 w-6"
              style={{ color: palette.primary }}
            >
              0{index + 1}
            </span>
            <p className="text-base leading-snug">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-3 pt-2 border-t" style={{ borderColor: palette.accent }}>
        <p className="text-xs opacity-40 mb-0.5">Informasi dari Apoteker</p>
        <p 
          className="text-base font-semibold"
          style={{ color: palette.primary }}
        >
          {pharmacistName}
        </p>
      </div>
    </div>
  );
};
