// Output format types
export type OutputFormatType = 'instagram-feed' | 'tiktok-story';

export interface OutputFormat {
  id: OutputFormatType;
  name: string;
  description: string;
  width: number;
  height: number;
  aspectRatio: string;
  safeArea: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export const outputFormats: OutputFormat[] = [
  { 
    id: 'instagram-feed', 
    name: 'Instagram Feed', 
    description: 'Format kotak 1:1',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    safeArea: { top: 0, bottom: 0, left: 0, right: 0 }
  },
  { 
    id: 'tiktok-story', 
    name: 'TikTok / IG Story', 
    description: 'Format potrait 9:16',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    safeArea: { top: 150, bottom: 300, left: 40, right: 40 }
  },
];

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
  | 'first-aid'
  | 'glassmorphism'
  | 'duotone'
  | 'claymorphism'
  | 'editorial'
  | 'chat-bubble'
  | 'bento-grid'
  | 'medical-blueprint'
  | 'do-dont'
  | 'problem-solution'
  | 'icon-matrix'
  | 'timeline'
  | 'qa-card'
  | 'comparison-card'
  | 'corporate-clean'
  | 'gradient-mesh'
  | 'consultation-split'
  | 'organic-wave'
  | 'classic-split'
  | 'geometric'
  | 'comparison-bold';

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
  | 'eye-health'
  | 'child-syrup-dosage'
  | 'antibiotic-usage'
  | 'drug-supplement-interaction'
  | 'child-fever-diarrhea'
  | 'eye-drops'
  | 'fasting-medication'
  | 'elderly-medication'
  | 'herbal-vs-modern'
  | 'drug-side-effects'
  | 'expired-medicine'
  | 'self-medication-risk'
  | 'pharmacist-consultation'
  | 'hidden-dehydration'
  | 'body-immunity'
  | 'ramadan-medication'
  | 'drug-myths-facts'
  | 'iron-supplement-stunting'
  | 'wise-supplement-herbal';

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
  | 'mint-leaf'
  | 'emerald-gold'
  | 'aqua-marine'
  | 'slate-teal'
  | 'royal-purple'
  | 'sky-cream';

export type LayoutColumns = 1 | 2;

export interface Layout {
  id: LayoutType;
  name: string;
  description: string;
  columns: LayoutColumns;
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
  { id: 'modern-grid', name: 'Modern Grid', description: 'Gabungan gaya klasik & bento grid', columns: 1 },
  { id: 'modern-card', name: 'Modern Card', description: 'Gaya kartu yang bersih', columns: 1 },
  { id: 'abstract-shape', name: 'Abstract Shape', description: 'Elemen gelombang dan geometris', columns: 1 },
  { id: 'paper-note', name: 'Paper Note', description: 'Gaya catatan kertas medis', columns: 1 },
  { id: 'neon-glow', name: 'Neon Glow', description: 'Latar gelap dengan aksen neon', columns: 1 },
  { id: 'minimalist', name: 'Minimalist', description: 'Bersih, font besar, ilustrasi tengah', columns: 1 },
  { id: 'comic-pop', name: 'Comic Pop', description: 'Gaya komik dengan panel & bubble', columns: 2 },
  { id: 'neo-brutalist', name: 'Neo-Brutalist', description: 'Gaya tegas, garis tebal, kontras', columns: 2 },
  { id: 'aurora-gradient', name: 'Aurora Gradient', description: 'Latar gradasi warna halus', columns: 1 },
  { id: 'split-screen', name: 'Split Screen', description: 'Perbandingan kiri dan kanan', columns: 2 },
  { id: 'first-aid', name: 'First Aid Kit', description: 'Visual tas P3K', columns: 1 },
  { id: 'glassmorphism', name: 'Glassmorphism', description: 'Efek kaca transparan modern', columns: 1 },
  { id: 'duotone', name: 'Duotone', description: 'Kombinasi dua warna kontras', columns: 1 },
  { id: 'claymorphism', name: 'Claymorphism', description: 'Efek 3D soft clay modern', columns: 1 },
  { id: 'editorial', name: 'Editorial', description: 'Gaya majalah profesional', columns: 2 },
  { id: 'chat-bubble', name: 'Chat Bubble', description: 'Gaya percakapan WhatsApp', columns: 1 },
  { id: 'bento-grid', name: 'Bento Grid', description: 'Grid asimetris ala Jepang', columns: 2 },
  { id: 'medical-blueprint', name: 'Medical Blueprint', description: 'Gaya cetak biru teknis medis', columns: 1 },
  { id: 'do-dont', name: 'Do & Don\'t Split', description: 'Dua kolom kontras untuk koreksi miskonsepsi', columns: 2 },
  { id: 'problem-solution', name: 'Problem – Solution', description: 'Masalah di atas, solusi di bawah', columns: 1 },
  { id: 'icon-matrix', name: 'Icon Matrix', description: 'Grid ikon dengan teks pendek', columns: 2 },
  { id: 'timeline', name: 'Timeline / Journey', description: 'Alur waktu kronologis', columns: 1 },
  { id: 'qa-card', name: 'Q&A Card', description: 'Format tanya-jawab konsultasi', columns: 1 },
  { id: 'comparison-card', name: 'Comparison Card', description: 'Tabel perbandingan literasi obat', columns: 2 },
  { id: 'corporate-clean', name: 'Corporate Clean', description: 'Warna biru/abu formal institusional', columns: 1 },
  { id: 'gradient-mesh', name: 'Gradient Mesh', description: 'Gradasi kompleks modern premium', columns: 1 },
  { id: 'consultation-split', name: 'Consultation Split', description: 'Dua kolom konsultasi apoteker profesional', columns: 2 },
  { id: 'organic-wave', name: 'Organic Wave', description: 'Elemen gelombang organik natural', columns: 1 },
  { id: 'classic-split', name: 'Classic Split', description: 'Dua kolom klasik elegan', columns: 2 },
  { id: 'geometric', name: 'Geometric', description: 'Bentuk geometris modern dan bold', columns: 1 },
  { id: 'comparison-bold', name: 'Comparison Bold', description: 'Do vs Don\'t dengan style bold dan overlay', columns: 2 },
];

export const topics: Topic[] = [
  { 
    id: 'random', 
    name: 'Topik Acak', 
    icon: '🎲', 
    title: 'Tips Kesehatan Hari Ini', 
    subtitle: 'Informasi kesehatan pilihan dari apoteker untuk Anda', 
    tips: [
      'Minum air putih minimal 8 gelas sehari untuk menjaga metabolisme tubuh dan membantu penyerapan obat',
      'Istirahat cukup 7-8 jam setiap malam agar sistem imun tubuh bekerja optimal melawan penyakit',
      'Olahraga rutin minimal 30 menit sehari untuk menjaga kesehatan jantung dan sirkulasi darah',
      'Konsumsi makanan bergizi seimbang dengan porsi sayur dan buah yang cukup setiap hari',
      'Rutin cek kesehatan dan konsultasi ke apoteker untuk mendapat informasi obat yang tepat'
    ] 
  },
  { 
    id: 'exercise-nutrition', 
    name: 'Olahraga & Makanan Sehat', 
    icon: '💪', 
    title: 'Gaya Hidup Sehat Pasien Kronis', 
    subtitle: 'Pendamping terapi obat untuk hasil optimal', 
    tips: [
      'Pasien diabetes & hipertensi: pilih olahraga ringan seperti jalan kaki, renang, atau bersepeda',
      'Makan sehat saja tidak cukup tanpa obat: keduanya harus berjalan beriringan untuk hasil terbaik',
      'Waktu makan & minum obat saling memengaruhi: beberapa obat harus diminum sebelum atau sesudah makan',
      'Olahraga berlebihan justru berisiko bagi pasien kronis: konsultasikan intensitas yang aman',
      'Apoteker dapat membantu menyelaraskan jadwal obat dengan pola makan dan aktivitas Anda'
    ] 
  },
  { 
    id: 'diabetes', 
    name: 'Diabetes & Kontrol Gula', 
    icon: '🩸', 
    title: 'Kontrol Gula Darah Optimal', 
    subtitle: 'Peran apoteker dalam terapi diabetes', 
    tips: [
      'Gula darah naik terus? Bisa jadi cara minum obatnya salah: waktu dan dosis harus tepat',
      'Diabetes bukan cuma soal gula, tapi disiplin terapi: minum obat teratur adalah kunci',
      'Obat diabetes diminum kapan? Beberapa sebelum makan, yang lain sesudah: tanyakan apoteker',
      'Kenapa gula darah tetap tinggi? Pola makan, aktivitas, dan kepatuhan obat saling memengaruhi',
      'Apoteker & pasien diabetes: kolaborasi untuk memantau terapi dan mencegah komplikasi'
    ] 
  },
  { 
    id: 'dagusibu', 
    name: 'DAGUSIBU: Kamus Obat', 
    icon: '💊', 
    title: 'DAGUSIBU', 
    subtitle: 'Dapatkan, Gunakan, Simpan, Buang Obat dengan Benar', 
    tips: [
      'DAPATKAN obat hanya di apotek resmi berizin atau fasilitas kesehatan yang terpercaya',
      'GUNAKAN obat sesuai petunjuk pada etiket: dosis, frekuensi, dan waktu minum yang tepat',
      'SIMPAN obat di tempat kering, sejuk, dan terhindar dari sinar matahari langsung',
      'BUANG obat kadaluarsa dengan benar: hancurkan kemasan dan campurkan dengan sampah lain',
      'Tanyakan informasi obat kepada apoteker untuk memastikan penggunaan yang aman dan efektif'
    ] 
  },
  { 
    id: 'hypertension', 
    name: 'Hipertensi & Kepatuhan Obat', 
    icon: '❤️', 
    title: 'Obat Hipertensi Seumur Hidup?', 
    subtitle: 'Fakta tentang terapi tekanan darah tinggi', 
    tips: [
      'Tekanan darah normal, boleh stop obat? Tidak semudah itu: konsultasikan dulu ke dokter',
      'Hipertensi sering tanpa gejala, tapi diam-diam merusak jantung, ginjal, dan otak',
      'Lupa minum obat hipertensi berdampak besar: tekanan bisa melonjak dan berisiko stroke',
      'Obat darah tinggi tidak langsung terasa efeknya, tapi penting untuk mencegah komplikasi',
      'Kenapa pasien hipertensi sering putus obat? Merasa sudah sehat padahal butuh terapi jangka panjang'
    ] 
  },
  { 
    id: 'medicine-storage', 
    name: 'Penyimpanan Obat Benar', 
    icon: '🏠', 
    title: 'Simpan Obat dengan Benar', 
    subtitle: 'Obat awet dan khasiat tetap terjaga optimal', 
    tips: [
      'Simpan obat di tempat kering dengan kelembaban rendah, hindari kamar mandi yang lembab',
      'Jauhkan obat dari sinar matahari langsung karena dapat merusak kandungan zat aktif obat',
      'Perhatikan suhu penyimpanan: obat biasa di suhu ruang 25-30°C, obat tertentu di kulkas 2-8°C',
      'Simpan obat dalam kemasan asli beserta brosur untuk memudahkan pengecekan informasi',
      'Letakkan obat di tempat yang tidak terjangkau anak-anak untuk mencegah kecelakaan'
    ] 
  },
  { 
    id: 'medicine-label', 
    name: 'Baca Etiket Obat', 
    icon: '🏷️', 
    title: 'Pahami Etiket Obat Anda', 
    subtitle: 'Informasi penting tertera di kemasan obat', 
    tips: [
      'Baca dosis dan aturan pakai dengan teliti: berapa tablet, berapa kali sehari, sebelum atau sesudah makan',
      'Perhatikan tanggal kadaluarsa dan jangan konsumsi obat yang sudah melewati batas waktu',
      'Cek efek samping dan peringatan khusus seperti mengantuk, tidak untuk ibu hamil, dll',
      'Perhatikan interaksi obat dengan makanan atau obat lain yang sedang Anda konsumsi',
      'Simpan nomor telepon apotek untuk bertanya jika ada informasi etiket yang kurang jelas'
    ] 
  },
  { 
    id: 'cough', 
    name: 'Batuk: Kering vs Berdahak', 
    icon: '😷', 
    title: 'Bedakan Batuk Kering & Berdahak', 
    subtitle: 'Obatnya berbeda, jangan salah pilih', 
    tips: [
      'Batuk kering vs batuk berdahak: obatnya beda! Antitusif untuk kering, ekspektoran untuk berdahak',
      'Batuk malam hari bisa karena GERD, alergi, atau asma: kenali penyebabnya untuk penanganan tepat',
      'Jangan asal minum obat batuk kombinasi: bisa kontraproduktif jika tidak sesuai jenis batuk',
      'Batuk lama tak sembuh lebih dari 2 minggu? Kapan perlu diperiksa ke dokter',
      'Anak batuk: hindari obat batuk dewasa dan obat yang mengandung kodein untuk anak di bawah 12 tahun'
    ] 
  },
  { 
    id: 'fever', 
    name: 'Demam: Dosis & Kapan ke Dokter', 
    icon: '🤒', 
    title: 'Parasetamol, Dosis Aman & Kapan ke Dokter', 
    subtitle: 'Penanganan demam yang tepat', 
    tips: [
      'Demam pada dewasa: kapan cukup obat di rumah, kapan harus waspada bahaya?',
      'Salah kaprah demam: kenapa tidak boleh kompres air dingin? Justru membuat tubuh menggigil',
      'Parasetamol aman asal tidak berlebihan: maksimal 4 gram per hari untuk dewasa',
      'Demam tinggi tidak selalu infeksi serius: tubuh sedang melawan patogen secara alami',
      'Demam lebih dari 3 hari: jangan abaikan, segera periksakan ke dokter'
    ] 
  },
  { 
    id: 'medication-compliance', 
    name: 'Kepatuhan Minum Obat', 
    icon: '⏰', 
    title: 'Kenapa Pasien Sering Gagal Patuh Obat?', 
    subtitle: 'Terapi berhasil dimulai dari disiplin minum obat', 
    tips: [
      'Obatnya ada, tapi tidak diminum teratur: ini masalah umum yang sering diabaikan pasien',
      'Lupa minum obat: masalah kecil, dampak besar untuk penyakit kronis seperti hipertensi dan diabetes',
      'Efek samping sering bikin pasien berhenti obat: laporkan ke apoteker untuk solusi yang tepat',
      'Minum obat tidak sesuai jadwal meningkatkan risiko kegagalan terapi dan resistensi',
      'Patuh minum obat = terapi berhasil: apoteker siap membantu Anda tetap teratur'
    ] 
  },
  { 
    id: 'sore-throat', 
    name: 'Nyeri Tenggorokan', 
    icon: '🧣', 
    title: 'Perlu Antibiotik atau Tidak?', 
    subtitle: 'Tidak semua sakit tenggorokan butuh antibiotik', 
    tips: [
      'Sakit tenggorokan tidak harus antibiotik: kebanyakan disebabkan virus yang sembuh sendiri',
      'Radang tenggorokan karena virus vs bakteri: gejalanya berbeda, penanganannya pun berbeda',
      'Permen hisap: mana yang sekadar nyaman, mana yang benar-benar membantu penyembuhan?',
      'Nyeri tenggorokan lebih dari 3 hari, apa artinya? Bisa jadi tanda infeksi bakteri',
      'Antibiotik sembarangan bisa berbahaya: meningkatkan risiko resistensi bakteri'
    ] 
  },
  { 
    id: 'stuffy-nose', 
    name: 'Pilek & Hidung Tersumbat', 
    icon: '👃', 
    title: 'Obat Apa yang Tepat?', 
    subtitle: 'Pilek & hidung tersumbat bisa diatasi dengan benar', 
    tips: [
      'Hidung tersumbat: flu biasa atau alergi? Penyebab berbeda, obatnya pun berbeda',
      'Semprot hidung dekongestan: tidak boleh dipakai lebih dari 3 hari berturut-turut',
      'Obat flu bikin ngantuk? Ini karena kandungan antihistamin generasi pertama',
      'Pilek pada anak: tidak semua perlu obat, kadang cukup istirahat dan cairan',
      'Salah pakai dekongestan bisa bikin hidung makin tersumbat (rebound congestion)'
    ] 
  },
  { 
    id: 'gerd-vs-maag', 
    name: 'GERD vs Maag', 
    icon: '🔥', 
    title: 'Salah Kaprah GERD & Maag', 
    subtitle: 'Jangan samakan semua sakit lambung', 
    tips: [
      'Asam lambung naik, maag, atau GERD? Ketiganya berbeda dan butuh penanganan berbeda',
      'Nyeri ulu hati tidak selalu maag biasa: bisa jadi GERD yang perlu penanganan khusus',
      'Obat maag diminum terus: aman? Penggunaan jangka panjang perlu pengawasan dokter',
      'GERD kambuh terus? Bisa jadi pola makannya salah: hindari makan malam menjelang tidur',
      'Konsultasi apoteker penting untuk keluhan lambung berulang yang tidak kunjung membaik'
    ] 
  },
  { 
    id: 'nausea-vomiting', 
    name: 'Mual & Muntah', 
    icon: '🤢', 
    title: 'Atasi Mual & Muntah', 
    subtitle: 'Pertolongan cepat saat mual menyerang', 
    tips: [
      'Makan dalam porsi kecil tapi sering, hindari perut terlalu kosong atau terlalu penuh',
      'Hindari bau menyengat seperti parfum kuat, asap rokok, atau makanan berbau tajam',
      'Minum jahe hangat atau peppermint tea yang terbukti efektif meredakan mual alami',
      'Duduk tegak atau berbaring dengan kepala lebih tinggi setelah makan untuk mencegah mual',
      'Gunakan obat antimual seperti domperidone 10 mg sebelum makan jika diperlukan'
    ] 
  },
  { 
    id: 'motion-sickness', 
    name: 'Mabuk Perjalanan', 
    icon: '🚗', 
    title: 'Bebas Mabuk Perjalanan', 
    subtitle: 'Nikmati perjalanan tanpa rasa mual', 
    tips: [
      'Duduk menghadap arah depan kendaraan dan fokuskan pandangan ke titik jauh di horizon',
      'Hindari membaca buku, main HP, atau aktivitas yang membutuhkan fokus dekat saat perjalanan',
      'Minum obat anti mabuk seperti dimenhidrinat 30-60 menit sebelum berangkat untuk pencegahan',
      'Makan ringan sebelum perjalanan, hindari perut terlalu kosong atau terlalu kenyang',
      'Buka jendela untuk sirkulasi udara segar dan hindari bau-bauan menyengat dalam kendaraan'
    ] 
  },
  { 
    id: 'diarrhea', 
    name: 'Diare & Dehidrasi', 
    icon: '🚽', 
    title: 'Atasi Diare dengan Cepat', 
    subtitle: 'Cegah dehidrasi dan pulihkan kondisi tubuh', 
    tips: [
      'Minum oralit setiap habis BAB untuk mengganti cairan dan elektrolit yang hilang',
      'Hindari makanan berminyak, pedas, dan susu yang dapat memperparah kondisi diare',
      'Konsumsi makanan BRAT: Banana, Rice, Apple sauce, Toast untuk membantu pemulihan usus',
      'Konsultasi ke dokter jika diare lebih dari 3 hari, berdarah, atau disertai demam tinggi',
      'Jangan sembarang minum antibiotik, karena kebanyakan diare disebabkan virus bukan bakteri'
    ] 
  },
  { 
    id: 'constipation-hemorrhoid', 
    name: 'Susah BAB & Wasir', 
    icon: '💩', 
    title: 'Lancar BAB, Bebas Wasir', 
    subtitle: 'Pencernaan sehat dimulai dari kebiasaan baik', 
    tips: [
      'Perbanyak konsumsi serat dari buah, sayur, dan biji-bijian minimal 25-30 gram per hari',
      'Minum air putih minimal 8 gelas sehari untuk melunakkan feses dan melancarkan BAB',
      'Jangan menunda BAB saat sudah terasa, segera ke toilet untuk mencegah feses mengeras',
      'Olahraga teratur seperti jalan kaki 30 menit sehari untuk merangsang gerakan usus',
      'Gunakan obat pencahar osmotik seperti laktulosa jika diperlukan, hindari penggunaan jangka panjang'
    ] 
  },
  { 
    id: 'stomach-cramp', 
    name: 'Perut Melilit', 
    icon: '🌀', 
    title: 'Redakan Perut Melilit', 
    subtitle: 'Atasi kram perut dengan cara yang tepat', 
    tips: [
      'Kompres perut dengan botol air hangat atau heating pad untuk melemaskan otot yang tegang',
      'Minum air hangat atau teh herbal seperti chamomile untuk menenangkan saluran pencernaan',
      'Hindari makanan dan minuman terlalu dingin yang dapat memicu kontraksi otot perut',
      'Gunakan obat antispasmodik seperti hyoscine butylbromide untuk meredakan kram perut',
      'Istirahat dengan posisi meringkuk (fetal position) untuk mengurangi tekanan pada perut'
    ] 
  },
  { 
    id: 'headache', 
    name: 'Sakit Kepala', 
    icon: '🤯', 
    title: 'Migrain, Tegang, atau Sinus?', 
    subtitle: 'Jangan samakan semua sakit kepala', 
    tips: [
      'Sakit kepala tegang vs migrain: beda penanganan, beda obat yang tepat',
      'Sakit kepala berulang bisa jadi tanda bahaya: perlu evaluasi lebih lanjut',
      'Obat sakit kepala: kapan cukup parasetamol, kapan perlu obat khusus migrain?',
      'Terlalu sering minum obat nyeri justru bisa menyebabkan sakit kepala rebound',
      'Identifikasi pemicu sakit kepala: stres, kurang tidur, dehidrasi, atau makanan tertentu'
    ] 
  },
  { 
    id: 'muscle-joint-pain', 
    name: 'Nyeri Otot & Sendi', 
    icon: '🦵', 
    title: 'Kapan Cukup Obat Luar?', 
    subtitle: 'Pilih penanganan yang tepat untuk nyeri Anda', 
    tips: [
      'Nyeri otot setelah olahraga: jangan langsung minum obat, istirahat dan kompres dulu',
      'Obat gosok vs obat minum: nyeri ringan cukup obat luar, nyeri berat perlu obat sistemik',
      'Nyeri sendi: bedakan pegal biasa dengan radang yang butuh penanganan lebih serius',
      'Obat nyeri tidak boleh sembarangan: NSAID punya risiko lambung dan ginjal',
      'Lansia perlu ekstra hati-hati dengan obat nyeri: dosis dan jenis obat harus disesuaikan'
    ] 
  },
  { 
    id: 'acne', 
    name: 'Jerawat', 
    icon: '✨', 
    title: 'Salah Pakai Skincare Bikin Parah', 
    subtitle: 'Perawatan jerawat yang tepat dari apoteker', 
    tips: [
      'Jerawat tidak selalu karena kulit kotor: hormon, stres, dan diet juga berpengaruh',
      'Salah urutan skincare bikin jerawat makin jadi: toner, serum, pelembab, sunscreen',
      'Obat jerawat tidak sama dengan skincare biasa: beda kandungan, beda fungsi',
      'Jerawat ringan vs jerawat meradang: penanganannya berbeda, jangan disamakan',
      'Stop gonta-ganti produk saat jerawatan: beri waktu kulit beradaptasi minimal 4-6 minggu'
    ] 
  },
  { 
    id: 'anemia', 
    name: 'Anemia', 
    icon: '🩸', 
    title: 'Bukan Cuma Kurang Darah Biasa', 
    subtitle: 'Kenali penyebab dan penanganan yang tepat', 
    tips: [
      'Anemia bikin lemas, tapi sering diremehkan: cek kadar Hb secara berkala',
      'Zat besi diminum tapi Hb tidak naik, kenapa? Bisa jadi cara minumnya salah',
      'Anemia: beda penyebab, beda penanganan: defisiensi besi, B12, atau folat',
      'Minum zat besi ada aturannya: jangan bersamaan dengan teh, kopi, atau kalsium',
      'Anemia pada remaja & dewasa muda: risiko tersembunyi yang perlu diwaspadai'
    ] 
  },
  { 
    id: 'chronic-fatigue', 
    name: 'Lelah Kronis', 
    icon: '🔋', 
    title: 'Jangan Anggap Remeh Lelah Berkepanjangan', 
    subtitle: 'Bisa jadi tanda masalah kesehatan', 
    tips: [
      'Capek terus padahal tidak banyak aktivitas? Bisa jadi ada masalah kesehatan tersembunyi',
      'Lelah kronis: kurang tidur atau kurang zat gizi? Atau tanda penyakit lain?',
      'Lelah bukan selalu karena kerja berat: cek tiroid, gula darah, dan kadar Hb',
      'Suplemen penambah stamina: perlu atau tidak? Tergantung penyebab kelelahan',
      'Konsultasikan keluhan lelah berkepanjangan ke apoteker atau dokter untuk evaluasi'
    ] 
  },
  { 
    id: 'vitamins-supplements', 
    name: 'Vitamin & Suplemen', 
    icon: '💊', 
    title: 'Perlu Vitamin atau Cukup dari Makanan?', 
    subtitle: 'Rasionalitas konsumsi suplemen', 
    tips: [
      'Suplemen harian: siapa yang benar-benar butuh? Tidak semua orang perlu suplemen',
      'Jangan asal minum vitamin: ada aturan waktu dan dosis yang tepat',
      'Vitamin mahal belum tentu paling cocok untuk kebutuhan tubuh Anda',
      'Minum banyak suplemen sekaligus bisa berbahaya karena risiko interaksi',
      'Konsultasi apoteker sebelum pilih suplemen: sesuaikan dengan kondisi dan kebutuhan'
    ] 
  },
  { 
    id: 'safe-skincare', 
    name: 'Skincare Aman', 
    icon: '✨', 
    title: 'Bedakan Obat & Kosmetik', 
    subtitle: 'Pilih produk yang aman dan sesuai', 
    tips: [
      'Skincare dan obat kulit: jangan disamakan, fungsi dan regulasinya berbeda',
      'Produk viral belum tentu aman: selalu cek izin edar BPOM sebelum pakai',
      'Krim racikan: kapan perlu, kapan berisiko? Konsultasikan ke apoteker atau dokter kulit',
      'Bahan aktif skincare yang perlu diwaspadai: retinoid, AHA/BHA, hydroquinone',
      'Konsultasi apoteker sebelum pakai produk aktif untuk menghindari efek samping'
    ] 
  },
  { 
    id: 'baby-health', 
    name: 'Kesehatan Bayi', 
    icon: '👶', 
    title: 'Obat yang Sering Disalahgunakan pada Bayi', 
    subtitle: 'Lindungi si kecil dari kesalahan obat', 
    tips: [
      'Obat dewasa tidak boleh untuk bayi: sistem tubuh bayi belum matang untuk metabolisme obat',
      'Salah dosis obat bayi bisa berbahaya: selalu gunakan alat takar yang tepat',
      'Obat bayi: usia menentukan keamanan, baca label dengan teliti',
      'Jangan asal beri obat saat bayi rewel: kenali dulu penyebabnya',
      'Obat tradisional pada bayi: tidak selalu aman, konsultasikan dulu ke tenaga kesehatan'
    ] 
  },
  { 
    id: 'eye-health', 
    name: 'Kesehatan Mata', 
    icon: '👁️', 
    title: 'Mata Kering Karena Layar', 
    subtitle: 'Jaga mata di era digital', 
    tips: [
      'Mata perih & sepet karena gadget: tanda mata kering yang perlu ditangani',
      'Terlalu lama menatap layar bikin mata kering: frekuensi kedip berkurang drastis',
      'Mata kering bukan cuma karena kurang tidur: bisa karena AC, angin, atau obat tertentu',
      'Aturan 20-20-20: setiap 20 menit, lihat objek 6 meter selama 20 detik',
      'Konsultasikan ke apoteker untuk memilih tetes mata yang sesuai kondisi Anda'
    ] 
  },
  { 
    id: 'child-syrup-dosage', 
    name: 'Obat Sirup Anak', 
    icon: '🧒', 
    title: 'Takaran Obat Sirup Anak', 
    subtitle: 'Dosis tepat untuk keamanan si kecil', 
    tips: [
      'Sendok makan ≠ sendok obat: gunakan selalu sendok takar atau spuit yang disediakan',
      'Salah dosis obat anak bisa berbahaya: terlalu sedikit tidak efektif, terlalu banyak beracun',
      'Takaran ml pada obat sirup harus presisi, jangan asal kira-kira atau menggunakan sendok dapur',
      'Obat anak tidak boleh "dibagi dua" sembarangan, konsultasikan dosis tepat ke apoteker',
      'Berat badan anak menentukan dosis obat yang aman, bukan hanya berdasarkan usia'
    ] 
  },
  { 
    id: 'antibiotic-usage', 
    name: 'Penggunaan Antibiotik', 
    icon: '💉', 
    title: 'Bijak Gunakan Antibiotik', 
    subtitle: 'Antibiotik bukan obat segala penyakit', 
    tips: [
      'Antibiotik bukan obat semua penyakit: tidak efektif untuk infeksi virus seperti flu biasa',
      'Berhenti antibiotik di tengah jalan meningkatkan risiko resistensi bakteri yang berbahaya',
      'Antibiotik untuk flu? Ini faktanya: flu disebabkan virus, antibiotik untuk bakteri',
      'Kenapa antibiotik harus dihabiskan? Untuk memastikan semua bakteri mati dan mencegah kekebalan',
      'Salah pakai antibiotik bikin bakteri kebal dan sulit diobati di kemudian hari'
    ] 
  },
  { 
    id: 'drug-supplement-interaction', 
    name: 'Interaksi Obat & Suplemen', 
    icon: '⚠️', 
    title: 'Waspadai Interaksi Obat', 
    subtitle: 'Kombinasi yang sering diabaikan', 
    tips: [
      'Minum obat barengan suplemen tidak selalu aman: beberapa kombinasi bisa berbahaya',
      'Obat & kopi: kafein dapat memengaruhi penyerapan dan efektivitas beberapa obat',
      'Vitamin C, zat besi perlu diminum dengan jarak waktu tertentu agar penyerapan optimal',
      'Obat + jamu/herbal: tidak selalu aman karena kandungan aktif bisa berinteraksi',
      'Konsultasi apoteker penting sebelum mengombinasikan berbagai produk kesehatan'
    ] 
  },
  { 
    id: 'child-fever-diarrhea', 
    name: 'Demam & Diare Anak', 
    icon: '👶', 
    title: 'Demam & Diare pada Anak', 
    subtitle: 'Kenali tanda bahaya yang harus diwaspadai', 
    tips: [
      'Demam anak: kapan cukup di rumah? Jika masih aktif bermain dan mau minum',
      'Diare anak: bahaya dehidrasi sering terlambat disadari, perhatikan frekuensi kencing',
      'Anak demam + diare harus segera ke dokter jika ada tanda dehidrasi atau lemas berlebihan',
      'Kesalahan umum: memberi obat dewasa pada anak atau dosis tidak sesuai berat badan',
      'Oralit pada anak: berikan setiap habis BAB cair untuk mengganti cairan yang hilang'
    ] 
  },
  { 
    id: 'eye-drops', 
    name: 'Obat Tetes Mata', 
    icon: '👁️', 
    title: 'Penggunaan Tetes Mata', 
    subtitle: 'Gunakan dengan benar dan aman', 
    tips: [
      'Tetes mata tidak boleh dipakai sembarangan: kenali jenis dan indikasi penggunaannya',
      'Mata merah: bedakan alergi, iritasi, atau infeksi karena penanganannya berbeda',
      'Tetes mata steroid berbahaya jika salah pakai: bisa menyebabkan glaukoma atau katarak',
      'Umur simpan tetes mata setelah dibuka umumnya hanya 1 bulan, perhatikan tanggal buka',
      'Jangan berbagi tetes mata dengan orang lain untuk mencegah penularan infeksi'
    ] 
  },
  { 
    id: 'fasting-medication', 
    name: 'Obat & Puasa', 
    icon: '🌙', 
    title: 'Minum Obat Saat Puasa', 
    subtitle: 'Mana yang membatalkan, mana yang aman?', 
    tips: [
      'Minum obat saat puasa: beberapa bentuk sediaan tidak membatalkan puasa',
      'Inhaler, tetes mata, tetes telinga, dan suntikan umumnya tidak membatalkan puasa',
      'Waktu minum obat saat puasa: sesuaikan jadwal saat sahur dan berbuka',
      'Jangan hentikan obat sendiri saat puasa tanpa konsultasi dokter atau apoteker',
      'Apoteker dapat membantu menyesuaikan jadwal minum obat selama bulan puasa'
    ] 
  },
  { 
    id: 'elderly-medication', 
    name: 'Obat & Lansia', 
    icon: '👴', 
    title: 'Keamanan Obat Lansia', 
    subtitle: 'Risiko dan perhatian khusus', 
    tips: [
      'Lansia minum banyak obat: risiko interaksi dan efek samping lebih tinggi',
      'Dosis obat lansia tidak selalu sama dengan dewasa: fungsi organ sudah menurun',
      'Efek samping obat lebih sering terjadi pada lansia: perhatikan tanda-tanda tidak biasa',
      'Jangan asal berbagi obat pada orang tua: setiap obat harus sesuai kondisi pasien',
      'Beberapa obat pada lansia meningkatkan risiko jatuh karena efek pusing atau lemas'
    ] 
  },
  { 
    id: 'herbal-vs-modern', 
    name: 'Herbal vs Obat Modern', 
    icon: '🌿', 
    title: 'Herbal atau Obat Modern?', 
    subtitle: 'Pilih yang tepat untuk kondisi Anda', 
    tips: [
      'Herbal alami tidak selalu aman: kandungan aktif bisa menyebabkan efek samping',
      'Herbal dan obat modern bisa saling berinteraksi dan menimbulkan masalah',
      'Kapan herbal boleh, kapan obat perlu? Tergantung kondisi dan tingkat keparahan',
      'Jangan hentikan obat resep dokter hanya karena beralih ke herbal tanpa konsultasi',
      'Pilih herbal yang sudah terdaftar BPOM dan konsultasikan dengan apoteker'
    ] 
  },
  { 
    id: 'drug-side-effects', 
    name: 'Efek Samping Obat', 
    icon: '⚡', 
    title: 'Waspadai Efek Samping', 
    subtitle: 'Jangan anggap remeh keluhan setelah minum obat', 
    tips: [
      'Mengantuk karena obat: waspadai jika harus mengemudi atau mengoperasikan mesin',
      'Mual akibat obat: beberapa obat memang menyebabkan ini, bisa disiasati dengan makan dulu',
      'Efek samping ringan yang tak boleh diabaikan: ruam kulit, gatal, atau bengkak',
      'Jangan anggap biasa setiap keluhan setelah minum obat: laporkan ke apoteker atau dokter',
      'Apoteker dapat membantu mengelola dan meminimalkan efek samping yang tidak nyaman'
    ] 
  },
  { 
    id: 'expired-medicine', 
    name: 'Obat Kadaluarsa', 
    icon: '📅', 
    title: 'Bahaya Obat Kadaluarsa', 
    subtitle: 'Cek sebelum konsumsi', 
    tips: [
      'Jangan pakai obat kadaluarsa: efektivitas menurun dan bisa berbahaya',
      'Obat yang berubah warna, bau, atau bentuk sudah tidak aman meski belum kadaluarsa',
      'Tanggal kedaluwarsa adalah batas jaminan kualitas dalam kondisi penyimpanan yang baik',
      'Obat sirup & salep umumnya hanya tahan 1-3 bulan setelah dibuka, catat tanggal buka',
      'Cara membuang obat yang benar: hancurkan kemasan, campur dengan tanah atau sampah lain'
    ] 
  },
  { 
    id: 'self-medication-risk', 
    name: 'Risiko Swamedikasi', 
    icon: '🚫', 
    title: 'Swamedikasi Bisa Berisiko', 
    subtitle: 'Batas aman mengobati diri sendiri', 
    tips: [
      'Jangan diagnosa diri sendiri pakai Google: informasi internet tidak selalu akurat',
      'Obat keras bukan untuk coba-coba: harus dengan resep dokter',
      'Minum obat sisa resep lama tidak selalu aman: kondisi bisa berbeda meski gejala mirip',
      'Kombinasi obat tanpa konsultasi bisa berbahaya karena risiko interaksi',
      'Swamedikasi ada batasnya: jika gejala tidak membaik dalam 3 hari, segera ke dokter'
    ] 
  },
  { 
    id: 'pharmacist-consultation', 
    name: 'Konsultasi Apoteker', 
    icon: '👨‍⚕️', 
    title: 'Pentingnya Konsultasi Apoteker', 
    subtitle: 'Mitra kesehatan yang sering terlupakan', 
    tips: [
      'Apoteker bukan sekadar penjaga obat: ahli dalam informasi dan keamanan obat',
      'Konsultasi apoteker bisa mencegah kesalahan obat yang berbahaya',
      'Tanya apoteker sebelum minum obat: dosis, cara pakai, dan efek samping',
      'Apoteker membantu memilih obat bebas yang tepat sesuai keluhan Anda',
      'Konsultasi singkat dengan apoteker gratis dan bisa berdampak besar pada keselamatan'
    ] 
  },
  { 
    id: 'hidden-dehydration', 
    name: 'Dehidrasi Tersembunyi', 
    icon: '💧', 
    title: 'Waspadai Dehidrasi', 
    subtitle: 'Masalah yang sering tidak disadari', 
    tips: [
      'Haus bukan satu-satunya tanda dehidrasi: perhatikan juga warna urin dan frekuensi kencing',
      'Orang aktif & pekerja lapangan lebih rentan dehidrasi meski tidak merasa haus',
      'Kurang minum bisa membuat obat kurang optimal bekerja di dalam tubuh',
      'Air putih adalah pilihan terbaik: minuman manis justru bisa memperburuk dehidrasi',
      'Beberapa obat seperti diuretik membuat tubuh lebih cepat kehilangan cairan'
    ] 
  },
  { 
    id: 'body-immunity', 
    name: 'Imunitas Tubuh', 
    icon: '🛡️', 
    title: 'Jaga Imunitas Tubuh', 
    subtitle: 'Pertahanan alami yang perlu dipelihara', 
    tips: [
      'Imunitas turun bukan cuma karena cuaca: stres, kurang tidur, dan nutrisi buruk juga berpengaruh',
      'Suplemen imun: tidak semua klaim terbukti secara ilmiah, pilih yang sudah teruji',
      'Imun kuat bukan berarti tidak pernah sakit: respons imun normal melawan patogen',
      'Vitamin C setiap hari tidak selalu diperlukan jika asupan buah dan sayur sudah cukup',
    'Pola hidup sehat lebih efektif menjaga imunitas daripada suplemen berlebihan'
    ] 
  },
  { 
    id: 'ramadan-medication', 
    name: 'Obat Saat Puasa Ramadan', 
    icon: '🌙', 
    title: 'Minum Obat Saat Puasa', 
    subtitle: 'Panduan aman berobat selama Ramadan', 
    tips: [
      'Obat 1x sehari: minum saat sahur atau berbuka, pilih waktu yang paling sesuai dengan jenis obat',
      'Obat 2x sehari: minum saat sahur dan berbuka, jarak minimal 8 jam antar dosis',
      'Obat 3x sehari: konsultasikan ke dokter/apoteker untuk penyesuaian dosis selama puasa',
      'Insulin & obat diabetes: perlu penyesuaian dosis untuk mencegah hipoglikemia saat puasa',
      'Obat yang tidak membatalkan puasa: tetes mata, tetes telinga, inhaler asma, suntikan non-nutrisi'
    ] 
  },
  { 
    id: 'drug-myths-facts', 
    name: 'Mitos vs Fakta Obat', 
    icon: '🔍', 
    title: 'Mitos vs Fakta Obat', 
    subtitle: 'Luruskan kesalahpahaman tentang obat', 
    tips: [
      'MITOS: Obat herbal selalu aman. FAKTA: Herbal juga bisa berinteraksi dengan obat lain',
      'MITOS: Antibiotik untuk semua infeksi. FAKTA: Antibiotik hanya untuk infeksi bakteri, bukan virus',
      'MITOS: Obat mahal pasti lebih bagus. FAKTA: Obat generik sama efektifnya dengan obat paten',
      'MITOS: Sudah enakan, boleh stop obat. FAKTA: Hentikan obat harus sesuai anjuran dokter/apoteker',
      'MITOS: Vitamin dosis tinggi lebih sehat. FAKTA: Kelebihan vitamin bisa berbahaya bagi tubuh'
    ] 
  },
  { 
    id: 'iron-supplement-stunting', 
    name: 'TTD Cegah Stunting', 
    icon: '🩺', 
    title: 'Tablet Tambah Darah Cegah Stunting', 
    subtitle: 'Peran TTD untuk remaja putri dan ibu hamil', 
    tips: [
      'Remaja putri wajib minum TTD 1 tablet/minggu untuk mencegah anemia yang berdampak pada kualitas kehamilan kelak',
      'Ibu hamil membutuhkan TTD 1 tablet/hari mulai trimester 2 hingga 3 bulan pasca persalinan (minimal 90 tablet)',
      'Anemia pada ibu hamil meningkatkan risiko BBLR dan stunting pada bayi yang dilahirkan',
      'Minum TTD dengan air jeruk atau vitamin C untuk meningkatkan penyerapan zat besi',
      'Hindari minum TTD bersamaan dengan teh, kopi, atau susu karena menghambat penyerapan zat besi'
    ] 
  },
  { 
    id: 'wise-supplement-herbal', 
    name: 'Bijak Pakai Suplemen/Herbal', 
    icon: '🌿', 
    title: 'Bijak Menggunakan Suplemen & Herbal', 
    subtitle: 'Panduan aman konsumsi suplemen dan herbal', 
    tips: [
      'Pastikan suplemen/herbal terdaftar BPOM: cek nomor registrasi di kemasan sebelum membeli',
      'Suplemen bukan pengganti obat: tidak bisa menyembuhkan penyakit, hanya membantu memenuhi kebutuhan nutrisi',
      'Herbal bisa berinteraksi dengan obat: jahe, bawang putih, ginkgo bisa meningkatkan risiko perdarahan',
      'Dosis lebih tinggi tidak berarti lebih baik: ikuti aturan pakai yang tertera pada kemasan',
      'Konsultasikan ke apoteker sebelum menggunakan suplemen/herbal bersamaan dengan obat resep'
    ] 
  },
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
  { id: 'emerald-gold', name: 'Emerald Gold', primary: '#1F6F50', secondary: '#2E8B57', accent: '#F4C430', background: '#F4EAD5', text: '#1B1B1B' },
  { id: 'aqua-marine', name: 'Aqua Marine', primary: '#289FB7', secondary: '#6ECBD3', accent: '#9FE7E7', background: '#E8FBFF', text: '#0F1A1B' },
  { id: 'slate-teal', name: 'Slate Teal', primary: '#2F404F', secondary: '#3894A1', accent: '#C7DAD3', background: '#F0F1EE', text: '#2F404F' },
  { id: 'royal-purple', name: 'Royal Purple', primary: '#102B53', secondary: '#4E7AB1', accent: '#CEB5D4', background: '#7D9FC0', text: '#102B53' },
  { id: 'sky-cream', name: 'Sky Cream', primary: '#3E88B0', secondary: '#6DA5CA', accent: '#ECDCB7', background: '#F4F2ED', text: '#3E88B0' },
];

export const getRandomTopic = (): Topic => {
  const randomTopics = topics.filter(t => t.id !== 'random');
  return randomTopics[Math.floor(Math.random() * randomTopics.length)];
};
