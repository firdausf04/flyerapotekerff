import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const FirstAidLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-4 flex flex-col"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* First Aid Kit Visual - Compact */}
      <div className="relative mb-2">
        {/* Kit body */}
        <div 
          className="rounded-t-2xl rounded-b-lg p-3 relative"
          style={{ backgroundColor: palette.primary }}
        >
          {/* Handle */}
          <div 
            className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-16 h-4 rounded-full border-3"
            style={{ borderColor: palette.text, backgroundColor: palette.primary }}
          />
          
          {/* Cross symbol */}
          <div className="flex items-center justify-center py-1">
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center relative"
              style={{ backgroundColor: palette.background }}
            >
              <div 
                className="absolute w-8 h-3 rounded"
                style={{ backgroundColor: palette.primary }}
              />
              <div 
                className="absolute w-3 h-8 rounded"
                style={{ backgroundColor: palette.primary }}
              />
            </div>
          </div>

          {/* Icon */}
          <div className="absolute top-2 right-3 text-xl">{topic.icon}</div>
        </div>

        {/* Kit label */}
        <div 
          className="p-2 rounded-b-lg"
          style={{ backgroundColor: palette.accent }}
        >
          <h1 
            className="text-sm font-bold text-center"
            style={{ color: palette.primary }}
          >
            {topic.title}
          </h1>
          <p className="text-[8px] text-center opacity-70">{topic.subtitle}</p>
        </div>
      </div>

      {/* Medical items / Tips */}
      <div className="flex-1 space-y-1.5">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex items-start gap-2 p-2 rounded-lg"
            style={{ backgroundColor: palette.accent }}
          >
            <div 
              className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: palette.primary }}
            >
              <div className="relative">
                <div 
                  className="w-3 h-1 rounded absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{ backgroundColor: palette.background }}
                />
                <div 
                  className="w-1 h-3 rounded absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{ backgroundColor: palette.background }}
                />
              </div>
            </div>
            <p className="text-[10px] leading-snug">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-2 p-2 rounded-lg flex items-center justify-between"
        style={{ 
          backgroundColor: palette.primary,
          color: palette.background
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-6 h-6 rounded flex items-center justify-center text-xs"
            style={{ backgroundColor: `${palette.background}20` }}
          >
            💊
          </div>
          <div>
            <p className="text-[8px] opacity-70">Apoteker</p>
            <p className="text-[10px] font-bold">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-0.5 rounded text-[8px] font-bold"
          style={{ backgroundColor: palette.secondary, color: palette.text }}
        >
          P3K TIPS
        </div>
      </div>
    </div>
  );
};
