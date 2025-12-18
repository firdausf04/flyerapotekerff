export type LayoutType = 
  | 'modern-grid' 
  | 'modern-card' 
  | 'abstract-shape' 
  | 'paper-note' 
  | 'neon-glow' 
  | 'minimalist' 
  | 'comic-pop' 
  | 'neo-brutalist' 
  | 'aurora-gradient' 
  | 'split-screen' 
  | 'first-aid';

export type TopicType = 
  | 'random' 
  | 'exercise-nutrition' 
  | 'diabetes' 
  | 'dagusibu' 
  | 'hypertension' 
  | 'medicine-storage' 
  | 'medicine-label' 
  | 'cough' 
  | 'fever' 
  | 'medication-compliance' 
  | 'sore-throat' 
  | 'stuffy-nose' 
  | 'gerd-vs-maag' 
  | 'nausea-vomiting' 
  | 'motion-sickness' 
  | 'diarrhea' 
  | 'constipation-hemorrhoid' 
  | 'stomach-cramp' 
  | 'headache' 
  | 'muscle-joint-pain' 
  | 'acne' 
  | 'anemia' 
  | 'chronic-fatigue' 
  | 'vitamins-supplements' 
  | 'safe-skincare' 
  | 'baby-health' 
  | 'eye-health';

export type PaletteType = 
  | 'original-pharmacy' 
  | 'electric-violet' 
  | 'earth-tones' 
  | 'deep-sea' 
  | 'forest-sage' 
  | 'lavender-mute' 
  | 'coffee-bean' 
  | 'patriot' 
  | 'urban-grey' 
  | 'cyber-punk' 
  | 'fresh-matcha' 
  | 'ocean-breeze' 
  | 'retro-vibe' 
  | 'sunset' 
  | 'mint-leaf';

export interface Layout {
  id: LayoutType;
  name: string;
  description: string;
}

export interface Topic {
  id: TopicType;
  name: string;
  icon: string;
  title: string;
  subtitle: string;
  tips: string[];
}

export interface Palette {
  id: PaletteType;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export const layouts: Layout[] = [
  { id: 'modern-grid', name: 'Modern Grid', description: 'Gabungan gaya klasik & bento grid' },
  { id: 'modern-card', name: 'Modern Card', description: 'Gaya kartu yang bersih' },
  { id: 'abstract-shape', name: 'Abstract Shape', description: 'Elemen gelombang dan geometris' },
  { id: 'paper-note', name: 'Paper Note', description: 'Gaya catatan kertas medis' },
  { id: 'neon-glow', name: 'Neon Glow', description: 'Latar gelap dengan aksen neon' },
  { id: 'minimalist', name: 'Minimalist', description: 'Bersih, font besar, ilustrasi tengah' },
  { id: 'comic-pop', name: 'Comic Pop', description: 'Gaya komik dengan panel & bubble' },
  { id: 'neo-brutalist', name: 'Neo-Brutalist', description: 'Gaya tegas, garis tebal, kontras' },
  { id: 'aurora-gradient', name: 'Aurora Gradient', description: 'Latar gradasi warna halus' },
  { id: 'split-screen', name: 'Split Screen', description: 'Perbandingan kiri dan kanan' },
  { id: 'first-aid', name: 'First Aid Kit', description: 'Visual tas P3K' },
];

export const topics: Topic[] = [
  { id: 'random', name: 'Topik Acak', icon: '🎲', title: 'Tips Kesehatan Hari Ini', subtitle: 'Informasi kesehatan pilihan untuk Anda', tips: ['Minum air putih minimal 8 gelas sehari', 'Istirahat cukup 7-8 jam', 'Olahraga rutin 30 menit'] },
  { id: 'exercise-nutrition', name: 'Olahraga & Makanan Sehat', icon: '💪', title: 'Hidup Sehat Dimulai dari Piring Anda', subtitle: 'Kombinasi olahraga & nutrisi seimbang', tips: ['Konsumsi sayur & buah setiap hari', 'Olahraga 150 menit per minggu', 'Kurangi gula & garam berlebih'] },
  { id: 'diabetes', name: 'Diabetes: Cegah & Kendali', icon: '🩸', title: 'Kenali & Cegah Diabetes', subtitle: 'Deteksi dini, hidup lebih sehat', tips: ['Cek gula darah rutin', 'Batasi karbohidrat sederhana', 'Jaga berat badan ideal'] },
  { id: 'dagusibu', name: 'DAGUSIBU: Kamus Obat', icon: '💊', title: 'DAGUSIBU', subtitle: 'Dapatkan, Gunakan, Simpan, Buang dengan Benar', tips: ['Dapatkan obat di tempat resmi', 'Gunakan sesuai petunjuk', 'Buang obat kadaluarsa dengan benar'] },
  { id: 'hypertension', name: 'Waspada Hipertensi', icon: '❤️', title: 'Jaga Tekanan Darah Anda', subtitle: 'Hipertensi: Silent Killer yang bisa dicegah', tips: ['Kurangi konsumsi garam', 'Kelola stres dengan baik', 'Cek tekanan darah rutin'] },
  { id: 'medicine-storage', name: 'Penyimpanan Obat Benar', icon: '🏠', title: 'Simpan Obat dengan Benar', subtitle: 'Obat awet, khasiat terjaga', tips: ['Simpan di tempat kering & sejuk', 'Jauhkan dari sinar matahari', 'Perhatikan suhu penyimpanan'] },
  { id: 'medicine-label', name: 'Baca Etiket Obat', icon: '🏷️', title: 'Pahami Etiket Obat Anda', subtitle: 'Informasi penting di kemasan obat', tips: ['Baca dosis & aturan pakai', 'Perhatikan tanggal kadaluarsa', 'Cek efek samping & peringatan'] },
  { id: 'cough', name: 'Batuk: Etika & Obat', icon: '😷', title: 'Atasi Batuk dengan Tepat', subtitle: 'Etika batuk & pilihan obat yang aman', tips: ['Tutup mulut saat batuk', 'Kenali jenis batuk Anda', 'Konsultasi jika batuk > 2 minggu'] },
  { id: 'fever', name: 'Demam: Pertolongan Pertama', icon: '🤒', title: 'Demam? Jangan Panik!', subtitle: 'Pertolongan pertama saat demam', tips: ['Kompres dengan air hangat', 'Minum banyak cairan', 'Konsumsi parasetamol sesuai dosis'] },
  { id: 'medication-compliance', name: 'Kepatuhan Minum Obat', icon: '⏰', title: 'Minum Obat Tepat Waktu', subtitle: 'Kunci kesembuhan ada di kepatuhan', tips: ['Buat jadwal minum obat', 'Gunakan alarm pengingat', 'Jangan stop tanpa konsultasi'] },
  { id: 'sore-throat', name: 'Nyeri Tenggorokan', icon: '🧣', title: 'Redakan Nyeri Tenggorokan', subtitle: 'Tips ampuh atasi sakit tenggorokan', tips: ['Kumur air garam hangat', 'Minum air hangat dengan madu', 'Hindari makanan pedas'] },
  { id: 'stuffy-nose', name: 'Hidung Tersumbat', icon: '👃', title: 'Bebas Hidung Tersumbat', subtitle: 'Bernapas lega kembali', tips: ['Hirup uap air hangat', 'Gunakan saline nasal spray', 'Tidur dengan bantal lebih tinggi'] },
  { id: 'gerd-vs-maag', name: 'GERD vs Maag Biasa', icon: '🔥', title: 'GERD atau Maag Biasa?', subtitle: 'Kenali perbedaan & penanganannya', tips: ['Hindari makan terlalu malam', 'Kurangi makanan asam & pedas', 'Jangan langsung berbaring setelah makan'] },
  { id: 'nausea-vomiting', name: 'Mual & Muntah', icon: '🤢', title: 'Atasi Mual & Muntah', subtitle: 'Pertolongan cepat saat mual menyerang', tips: ['Makan dalam porsi kecil', 'Hindari bau menyengat', 'Minum jahe atau peppermint'] },
  { id: 'motion-sickness', name: 'Mabuk Perjalanan', icon: '🚗', title: 'Bebas Mabuk Perjalanan', subtitle: 'Nikmati perjalanan tanpa mual', tips: ['Duduk menghadap depan', 'Hindari membaca saat perjalanan', 'Minum obat anti mabuk sebelum berangkat'] },
  { id: 'diarrhea', name: 'Diare & Dehidrasi', icon: '🚽', title: 'Atasi Diare dengan Cepat', subtitle: 'Cegah dehidrasi, pulihkan tubuh', tips: ['Minum oralit atau larutan gula garam', 'Hindari makanan berminyak', 'Konsultasi jika diare > 3 hari'] },
  { id: 'constipation-hemorrhoid', name: 'Susah BAB & Wasir', icon: '💩', title: 'Lancar BAB, Bebas Wasir', subtitle: 'Pencernaan sehat dimulai dari kebiasaan', tips: ['Perbanyak serat dari buah & sayur', 'Minum air putih cukup', 'Jangan menunda BAB'] },
  { id: 'stomach-cramp', name: 'Perut Melilit', icon: '🌀', title: 'Redakan Perut Melilit', subtitle: 'Atasi kram perut dengan tepat', tips: ['Kompres hangat perut', 'Minum air hangat', 'Hindari makanan terlalu dingin'] },
  { id: 'headache', name: 'Sakit Kepala', icon: '🤯', title: 'Bebas Sakit Kepala', subtitle: 'Kenali penyebab & solusinya', tips: ['Istirahat di ruangan gelap', 'Pijat lembut pelipis', 'Minum air putih cukup'] },
  { id: 'muscle-joint-pain', name: 'Nyeri Otot & Sendi', icon: '🦵', title: 'Atasi Nyeri Otot & Sendi', subtitle: 'Bergerak bebas tanpa rasa sakit', tips: ['Kompres dingin untuk bengkak akut', 'Kompres hangat untuk nyeri kronis', 'Lakukan peregangan ringan'] },
  { id: 'acne', name: 'Jerawat Membandel', icon: '✨', title: 'Kulit Bersih Tanpa Jerawat', subtitle: 'Perawatan jerawat yang tepat', tips: ['Cuci muka 2x sehari', 'Jangan memencet jerawat', 'Gunakan produk non-komedogenik'] },
  { id: 'anemia', name: 'Anemia (Kurang Darah)', icon: '🩸', title: 'Cegah Anemia', subtitle: 'Tubuh bertenaga dengan darah sehat', tips: ['Konsumsi makanan kaya zat besi', 'Makan sayuran hijau', 'Konsumsi vitamin C untuk penyerapan'] },
  { id: 'chronic-fatigue', name: 'Lelah Kronis', icon: '🔋', title: 'Lawan Kelelahan Kronis', subtitle: 'Kembalikan energi Anda', tips: ['Tidur cukup & teratur', 'Kelola stres', 'Cek kesehatan berkala'] },
  { id: 'vitamins-supplements', name: 'Vitamin & Suplemen', icon: '💊', title: 'Bijak Konsumsi Suplemen', subtitle: 'Kapan perlu vitamin tambahan?', tips: ['Utamakan dari makanan', 'Konsultasi sebelum konsumsi', 'Tidak berlebihan adalah kunci'] },
  { id: 'safe-skincare', name: 'Skincare Aman', icon: '✨', title: 'Skincare Aman & Efektif', subtitle: 'Pilih produk perawatan kulit yang tepat', tips: ['Cek BPOM pada kemasan', 'Lakukan patch test', 'Sesuaikan dengan jenis kulit'] },
  { id: 'baby-health', name: 'Kesehatan Bayi', icon: '👶', title: 'Jaga Kesehatan Si Kecil', subtitle: 'Tips perawatan bayi sehat', tips: ['Imunisasi lengkap tepat waktu', 'ASI eksklusif 6 bulan', 'Jaga kebersihan & hygiene'] },
  { id: 'eye-health', name: 'Kesehatan Mata', icon: '👁️', title: 'Jaga Kesehatan Mata', subtitle: 'Penglihatan jernih seumur hidup', tips: ['Istirahatkan mata dari layar', 'Konsumsi makanan kaya vitamin A', 'Gunakan kacamata pelindung'] },
];

export const palettes: Palette[] = [
  { id: 'original-pharmacy', name: 'Original Farmasi', primary: '#2563EB', secondary: '#F97316', accent: '#DBEAFE', background: '#FFFFFF', text: '#1E3A5F' },
  { id: 'electric-violet', name: 'Electric Violet', primary: '#7C3AED', secondary: '#FBBF24', accent: '#EDE9FE', background: '#FAFAF9', text: '#4C1D95' },
  { id: 'earth-tones', name: 'Earth Tones', primary: '#059669', secondary: '#D4A574', accent: '#ECFDF5', background: '#FFFBEB', text: '#064E3B' },
  { id: 'deep-sea', name: 'Deep Sea', primary: '#0D9488', secondary: '#164E63', accent: '#CCFBF1', background: '#0F172A', text: '#F0FDFA' },
  { id: 'forest-sage', name: 'Forest Sage', primary: '#4D7C0F', secondary: '#84CC16', accent: '#ECFCCB', background: '#FEFCE8', text: '#365314' },
  { id: 'lavender-mute', name: 'Lavender Mute', primary: '#9333EA', secondary: '#A78BFA', accent: '#F3E8FF', background: '#FAF5FF', text: '#581C87' },
  { id: 'coffee-bean', name: 'Coffee Bean', primary: '#78350F', secondary: '#D97706', accent: '#FEF3C7', background: '#FFFBEB', text: '#451A03' },
  { id: 'patriot', name: 'Patriot', primary: '#DC2626', secondary: '#1D4ED8', accent: '#FEE2E2', background: '#FFFFFF', text: '#1E3A8A' },
  { id: 'urban-grey', name: 'Urban Grey', primary: '#374151', secondary: '#F97316', accent: '#F3F4F6', background: '#F9FAFB', text: '#111827' },
  { id: 'cyber-punk', name: 'Cyber Punk', primary: '#2563EB', secondary: '#EC4899', accent: '#DBEAFE', background: '#0F172A', text: '#F8FAFC' },
  { id: 'fresh-matcha', name: 'Fresh Matcha', primary: '#22C55E', secondary: '#86EFAC', accent: '#DCFCE7', background: '#F0FDF4', text: '#14532D' },
  { id: 'ocean-breeze', name: 'Ocean Breeze', primary: '#0EA5E9', secondary: '#38BDF8', accent: '#E0F2FE', background: '#F0F9FF', text: '#0C4A6E' },
  { id: 'retro-vibe', name: 'Retro Vibe', primary: '#14B8A6', secondary: '#F59E0B', accent: '#CCFBF1', background: '#FFFBEB', text: '#134E4A' },
  { id: 'sunset', name: 'Sunset', primary: '#EA580C', secondary: '#FDBA74', accent: '#FFEDD5', background: '#FFF7ED', text: '#7C2D12' },
  { id: 'mint-leaf', name: 'Mint Leaf', primary: '#10B981', secondary: '#6EE7B7', accent: '#D1FAE5', background: '#ECFDF5', text: '#065F46' },
];

export const getRandomTopic = (): Topic => {
  const randomTopics = topics.filter(t => t.id !== 'random');
  return randomTopics[Math.floor(Math.random() * randomTopics.length)];
};
