import { Topic, Palette } from '@/data/flyerData';

interface LayoutProps {
  topic: Topic;
  palette: Palette;
  pharmacistName: string;
}

/**
 * Helper function untuk menambahkan opasitas ke kode warna Hex secara aman.
 * Jika input bukan Hex 6 digit, ia akan mengembalikan warna asli (fallback).
 */
const addAlpha = (color: string, opacity: number) => {
  // Pastikan color adalah valid hex 6 digit
  if (/^#([A-Fa-f0-9]{6})$/.test(color)) {
    const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0');
    return `${color}${alpha}`;
  }
  return color; // Kembalikan apa adanya jika bukan hex (misal: rgb/rgba)
};

export const AbstractShapeLayout = ({ topic, palette, pharmacistName }: LayoutProps) => {
  return (
    <div 
      className="w-full h-full relative overflow-hidden flex flex-col"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Abstract shapes - Added aria-hidden for accessibility */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none" 
        viewBox="0 0 400 400" 
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse cx="350" cy="50" rx="120" ry="80" fill={palette.accent} opacity="0.6" />
        <ellipse cx="50" cy="350" rx="100" ry="60" fill={palette.secondary} opacity="0.3" />
      </svg>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full p-5 flex flex-col">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          {/* Icon Circle: Menggunakan Flexbox untuk centering yang lebih tajam */}
          <div 
            className="w-12 h-12 rounded-full text-2xl shadow-lg flex items-center justify-center flex-shrink-0"
            style={{ 
              backgroundColor: palette.background, 
              border: `2px solid ${palette.primary}`
            }}
          >
            {topic.icon}
          </div>
          
          <div 
            className="px-3 py-1 rounded-full text-xs font-semibold"
            style={{ backgroundColor: palette.primary, color: palette.background }}
          >
            Tips Kesehatan
          </div>
        </div>

        {/* Title */}
        <h1 
          className="text-2xl font-bold mb-1 leading-tight"
          style={{ color: palette.primary }}
        >
          {topic.title}
        </h1>
        <p className="text-sm opacity-70 mb-4">{topic.subtitle}</p>

        {/* Tips Section */}
        <div className="flex flex-col gap-3">
          {topic.tips.map((tip, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-3 rounded-xl backdrop-blur-sm transition-colors"
              style={{ 
                // MENGGUNAKAN HELPER: Lebih aman daripada string concatenation manual
                backgroundColor: addAlpha(palette.accent, 0.5) 
              }}
            >
              <div 
                className="w-6 h-6 rounded text-sm font-bold flex-shrink-0 flex items-center justify-center"
                style={{ 
                  backgroundColor: palette.primary, 
                  color: palette.background
                }}
              >
                {index + 1}
              </div>
              <p className="text-sm font-medium leading-snug">{tip}</p>
            </div>
          ))}
        </div>

        {/* Footer: Menggunakan mt-auto agar selalu terdorong ke bawah */}
        <div 
          className="mt-auto pt-4"
        >
          <div 
            className="p-3 rounded-xl flex items-center justify-between shadow-sm"
            style={{ backgroundColor: palette.accent }}
          >
            <div>
              <p className="text-[10px] uppercase tracking-wider opacity-60">Apoteker</p>
              <p className="text-sm font-bold leading-none">{pharmacistName}</p>
            </div>
            <p className="text-xs opacity-70 italic">Konsultasikan dengan ahli ✨</p>
          </div>
        </div>

      </div>
    </div>
  );
};