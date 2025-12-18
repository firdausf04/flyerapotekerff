import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

export const FirstAidLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full p-5 flex flex-col"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* First Aid Kit Visual */}
      <div className="relative mb-4">
        {/* Kit body */}
        <div 
          className="rounded-t-3xl rounded-b-xl p-4 relative"
          style={{ backgroundColor: palette.primary }}
        >
          {/* Handle */}
          <div 
            className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-20 h-6 rounded-full border-4"
            style={{ borderColor: palette.text, backgroundColor: palette.primary }}
          />
          
          {/* Cross symbol */}
          <div className="flex items-center justify-center py-2">
            <div 
              className="w-16 h-16 rounded-lg flex items-center justify-center relative"
              style={{ backgroundColor: palette.background }}
            >
              <div 
                className="absolute w-12 h-4 rounded"
                style={{ backgroundColor: palette.primary }}
              />
              <div 
                className="absolute w-4 h-12 rounded"
                style={{ backgroundColor: palette.primary }}
              />
            </div>
          </div>

          {/* Icon */}
          <div className="absolute top-4 right-4 text-2xl">{topic.icon}</div>
        </div>

        {/* Kit label */}
        <div 
          className="p-3 rounded-b-xl border-t-0"
          style={{ backgroundColor: palette.accent }}
        >
          <h1 
            className="text-lg font-bold text-center"
            style={{ color: palette.primary }}
          >
            {topic.title}
          </h1>
          <p className="text-[10px] text-center opacity-70">{topic.subtitle}</p>
        </div>
      </div>

      {/* Medical items / Tips */}
      <div className="flex-1 space-y-2">
        {topic.tips.map((tip, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 rounded-xl"
            style={{ backgroundColor: palette.accent }}
          >
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: palette.primary }}
            >
              <div className="relative">
                <div 
                  className="w-4 h-1 rounded absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{ backgroundColor: palette.background }}
                />
                <div 
                  className="w-1 h-4 rounded absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{ backgroundColor: palette.background }}
                />
              </div>
            </div>
            <p className="text-xs leading-relaxed pt-1">{tip}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div 
        className="mt-3 p-3 rounded-xl flex items-center justify-between"
        style={{ 
          backgroundColor: palette.primary,
          color: palette.background
        }}
      >
        <div className="flex items-center gap-2">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
            style={{ backgroundColor: `${palette.background}20` }}
          >
            💊
          </div>
          <div>
            <p className="text-[10px] opacity-70">Apoteker</p>
            <p className="text-xs font-bold">{pharmacistName}</p>
          </div>
        </div>
        <div 
          className="px-2 py-1 rounded text-[10px] font-bold"
          style={{ backgroundColor: palette.secondary, color: palette.text }}
        >
          P3K TIPS
        </div>
      </div>
    </div>
  );
};
