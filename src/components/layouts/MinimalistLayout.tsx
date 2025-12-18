import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const MinimalistLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-8 flex flex-col items-center justify-center text-center"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Central Icon */}
      <div 
        className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-6"
        style={{ backgroundColor: palette.accent }}
      >
        {topic.icon}
      </div>

      {/* Title */}
      <h1 
        className="text-3xl font-bold mb-2 tracking-tight"
        style={{ color: palette.primary }}
      >
        {topic.title}
      </h1>
      
      {/* Subtitle */}
      <p className="text-sm opacity-60 mb-8 max-w-[80%]">{topic.subtitle}</p>

      {/* Divider */}
      <div 
        className="w-12 h-1 rounded-full mb-8"
        style={{ backgroundColor: palette.secondary }}
      />

      {/* Tips - Simple list */}
      <div className="space-y-4 w-full max-w-[85%]">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex items-center gap-3"
          >
            <span 
              className="text-xs font-bold"
              style={{ color: palette.primary }}
            >
              0{index + 1}
            </span>
            <div 
              className="flex-1 h-px"
              style={{ backgroundColor: palette.accent }}
            />
            <p className="text-xs text-left flex-[3]">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto pt-6">
        <p className="text-[10px] opacity-40 mb-1">Informasi dari Apoteker</p>
        <p 
          className="text-sm font-semibold"
          style={{ color: palette.primary }}
        >
          {pharmacistName}
        </p>
      </div>
    </div>
  );
};
