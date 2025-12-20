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
  | 'body-immunity';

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
    title: 'Hidup Sehat Dimulai dari Piring Anda', 
    subtitle: 'Kombinasi olahraga & nutrisi seimbang untuk tubuh prima', 
    tips: [
      'Konsumsi sayur dan buah 5 porsi sehari untuk memenuhi kebutuhan vitamin dan mineral tubuh',
      'Olahraga minimal 150 menit per minggu dengan intensitas sedang seperti jalan cepat atau bersepeda',
      'Kurangi konsumsi gula tambahan maksimal 50 gram per hari untuk mencegah diabetes dan obesitas',
      'Batasi asupan garam tidak lebih dari 1 sendok teh per hari untuk menjaga tekanan darah normal',
      'Pilih karbohidrat kompleks seperti nasi merah, oatmeal, dan roti gandum untuk energi tahan lama'
    ] 
  },
  { 
    id: 'diabetes', 
    name: 'Diabetes: Cegah & Kendali', 
    icon: '🩸', 
    title: 'Kenali & Cegah Diabetes', 
    subtitle: 'Deteksi dini gula darah tinggi untuk hidup lebih sehat', 
    tips: [
      'Cek gula darah puasa secara rutin, normal jika di bawah 100 mg/dL untuk deteksi dini diabetes',
      'Batasi karbohidrat sederhana seperti nasi putih, roti tawar, dan minuman manis berlebihan',
      'Jaga berat badan ideal dengan menghitung IMT (Indeks Massa Tubuh) antara 18,5-24,9',
      'Minum obat diabetes sesuai dosis dan waktu yang dianjurkan dokter, jangan skip tanpa konsultasi',
      'Periksa kaki setiap hari untuk mencegah komplikasi luka diabetes yang sulit sembuh'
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
    name: 'Waspada Hipertensi', 
    icon: '❤️', 
    title: 'Jaga Tekanan Darah Anda', 
    subtitle: 'Hipertensi adalah Silent Killer yang bisa dicegah', 
    tips: [
      'Kurangi konsumsi garam maksimal 1 sendok teh per hari untuk mencegah kenaikan tekanan darah',
      'Kelola stres dengan teknik relaksasi seperti meditasi, yoga, atau hobi yang menyenangkan',
      'Cek tekanan darah rutin minimal sebulan sekali, target normal di bawah 120/80 mmHg',
      'Minum obat antihipertensi secara teratur sesuai resep dokter, jangan berhenti tiba-tiba',
      'Hindari merokok dan batasi alkohol karena dapat meningkatkan tekanan darah secara signifikan'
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
    name: 'Batuk: Etika & Obat', 
    icon: '😷', 
    title: 'Atasi Batuk dengan Tepat', 
    subtitle: 'Etika batuk dan pilihan obat yang aman', 
    tips: [
      'Tutup mulut dan hidung dengan tisu atau siku bagian dalam saat batuk untuk mencegah penularan',
      'Kenali jenis batuk: batuk kering gunakan antitusif, batuk berdahak gunakan ekspektoran',
      'Konsultasi ke dokter jika batuk berlangsung lebih dari 2 minggu atau disertai darah',
      'Perbanyak minum air hangat dan istirahat cukup untuk membantu proses penyembuhan',
      'Hindari antibiotik tanpa resep karena batuk biasa umumnya disebabkan oleh virus'
    ] 
  },
  { 
    id: 'fever', 
    name: 'Demam: Pertolongan Pertama', 
    icon: '🤒', 
    title: 'Demam? Jangan Panik!', 
    subtitle: 'Pertolongan pertama saat demam menyerang', 
    tips: [
      'Kompres dengan air hangat (bukan air dingin) di dahi, ketiak, dan lipatan paha',
      'Minum banyak cairan seperti air putih, jus, atau sup untuk mencegah dehidrasi',
      'Konsumsi parasetamol sesuai dosis: dewasa 500-1000 mg, maksimal 4 gram per hari',
      'Kenakan pakaian tipis dan nyaman, jangan selimuti berlebihan agar panas tubuh bisa keluar',
      'Segera ke dokter jika demam di atas 39°C, kejang, atau berlangsung lebih dari 3 hari'
    ] 
  },
  { 
    id: 'medication-compliance', 
    name: 'Kepatuhan Minum Obat', 
    icon: '⏰', 
    title: 'Minum Obat Tepat Waktu', 
    subtitle: 'Kunci kesembuhan ada di kepatuhan minum obat', 
    tips: [
      'Buat jadwal minum obat yang konsisten dan sesuaikan dengan rutinitas harian Anda',
      'Gunakan alarm atau aplikasi pengingat di HP untuk memastikan tidak lupa minum obat',
      'Jangan menghentikan obat tanpa konsultasi dokter meskipun sudah merasa sembuh',
      'Siapkan kotak obat mingguan (pill organizer) untuk memudahkan mengingat dosis harian',
      'Catat efek samping yang dirasakan dan laporkan ke apoteker atau dokter saat kontrol'
    ] 
  },
  { 
    id: 'sore-throat', 
    name: 'Nyeri Tenggorokan', 
    icon: '🧣', 
    title: 'Redakan Nyeri Tenggorokan', 
    subtitle: 'Tips ampuh mengatasi sakit tenggorokan', 
    tips: [
      'Kumur dengan air garam hangat (1/2 sendok teh garam dalam segelas air) 3-4 kali sehari',
      'Minum air hangat dengan campuran madu dan perasan lemon untuk meredakan iritasi',
      'Hindari makanan pedas, asam, dan minuman dingin yang dapat memperparah peradangan',
      'Gunakan lozenges atau permen pelega tenggorokan yang mengandung antiseptik',
      'Istirahatkan suara dan hindari berteriak untuk mempercepat proses penyembuhan'
    ] 
  },
  { 
    id: 'stuffy-nose', 
    name: 'Hidung Tersumbat', 
    icon: '👃', 
    title: 'Bebas Hidung Tersumbat', 
    subtitle: 'Kembali bernapas lega dengan cara yang tepat', 
    tips: [
      'Hirup uap air hangat selama 10-15 menit untuk melembabkan dan melancarkan saluran napas',
      'Gunakan saline nasal spray atau tetes hidung NaCl 0,9% untuk membersihkan lendir',
      'Tidur dengan posisi kepala lebih tinggi menggunakan bantal tambahan agar napas lebih lega',
      'Minum banyak cairan hangat untuk membantu mengencerkan lendir yang menyumbat',
      'Gunakan dekongestan seperti pseudoefedrin sesuai dosis, maksimal 3 hari untuk mencegah ketergantungan'
    ] 
  },
  { 
    id: 'gerd-vs-maag', 
    name: 'GERD vs Maag Biasa', 
    icon: '🔥', 
    title: 'GERD atau Maag Biasa?', 
    subtitle: 'Kenali perbedaan dan cara penanganannya', 
    tips: [
      'GERD ditandai rasa terbakar di dada (heartburn) yang naik ke tenggorokan, berbeda dengan maag biasa',
      'Hindari makan besar mendekati waktu tidur, minimal 2-3 jam sebelum berbaring',
      'Kurangi makanan pemicu: pedas, asam, berlemak, kafein, coklat, dan minuman bersoda',
      'Jangan langsung berbaring setelah makan, duduk tegak atau berjalan ringan selama 30 menit',
      'Gunakan antasida untuk gejala ringan, konsultasi dokter jika gejala berlangsung lebih dari 2 minggu'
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
    title: 'Bebas Sakit Kepala', 
    subtitle: 'Kenali penyebab dan temukan solusinya', 
    tips: [
      'Istirahat di ruangan gelap dan tenang, hindari cahaya terang dan suara keras yang memperparah',
      'Pijat lembut pelipis, tengkuk, dan bahu dengan gerakan memutar untuk meredakan ketegangan',
      'Minum air putih cukup karena dehidrasi ringan sering menjadi penyebab sakit kepala',
      'Gunakan parasetamol 500-1000 mg atau ibuprofen 200-400 mg sesuai kebutuhan',
      'Segera ke dokter jika sakit kepala sangat hebat, tiba-tiba, atau disertai gangguan penglihatan'
    ] 
  },
  { 
    id: 'muscle-joint-pain', 
    name: 'Nyeri Otot & Sendi', 
    icon: '🦵', 
    title: 'Atasi Nyeri Otot & Sendi', 
    subtitle: 'Bergerak bebas tanpa rasa sakit', 
    tips: [
      'Gunakan kompres dingin untuk cedera akut (bengkak baru) selama 15-20 menit beberapa kali sehari',
      'Gunakan kompres hangat untuk nyeri kronis atau kekakuan otot untuk melancarkan sirkulasi darah',
      'Lakukan peregangan ringan secara rutin untuk menjaga fleksibilitas otot dan sendi',
      'Gunakan krim atau gel pereda nyeri seperti diklofenak atau metil salisilat untuk area lokal',
      'Minum obat antiinflamasi seperti ibuprofen setelah makan untuk meredakan nyeri dan peradangan'
    ] 
  },
  { 
    id: 'acne', 
    name: 'Jerawat Membandel', 
    icon: '✨', 
    title: 'Kulit Bersih Tanpa Jerawat', 
    subtitle: 'Perawatan jerawat yang tepat dan aman', 
    tips: [
      'Cuci muka 2x sehari dengan pembersih lembut, terlalu sering mencuci justru memperparah jerawat',
      'Jangan memencet atau memecahkan jerawat karena berisiko infeksi dan bekas luka permanen',
      'Gunakan produk non-komedogenik yang tidak menyumbat pori-pori dan sesuai jenis kulit',
      'Kandungan efektif untuk jerawat: benzoyl peroxide, salicylic acid, atau adapalene gel',
      'Konsultasi ke dokter kulit jika jerawat parah, meradang, atau tidak membaik setelah 2 bulan perawatan'
    ] 
  },
  { 
    id: 'anemia', 
    name: 'Anemia (Kurang Darah)', 
    icon: '🩸', 
    title: 'Cegah Anemia', 
    subtitle: 'Tubuh bertenaga dengan darah yang sehat', 
    tips: [
      'Konsumsi makanan kaya zat besi seperti daging merah, hati, bayam, dan kacang-kacangan',
      'Makan sayuran hijau seperti bayam, kangkung, dan brokoli yang mengandung zat besi nabati',
      'Konsumsi vitamin C bersamaan dengan makanan kaya besi untuk meningkatkan penyerapan',
      'Hindari minum teh atau kopi bersamaan dengan makan karena menghambat penyerapan zat besi',
      'Minum suplemen zat besi jika dianjurkan dokter, sebaiknya saat perut kosong untuk penyerapan optimal'
    ] 
  },
  { 
    id: 'chronic-fatigue', 
    name: 'Lelah Kronis', 
    icon: '🔋', 
    title: 'Lawan Kelelahan Kronis', 
    subtitle: 'Kembalikan energi dan semangat Anda', 
    tips: [
      'Tidur cukup dan teratur 7-8 jam per malam dengan jadwal tidur dan bangun yang konsisten',
      'Kelola stres dengan teknik relaksasi, meditasi, atau melakukan hobi yang menyenangkan',
      'Cek kesehatan berkala untuk mendeteksi penyebab seperti anemia, tiroid, atau diabetes',
      'Olahraga ringan secara teratur justru meningkatkan energi dibanding terus beristirahat',
      'Kurangi konsumsi kafein berlebihan yang justru membuat lelah setelah efeknya hilang'
    ] 
  },
  { 
    id: 'vitamins-supplements', 
    name: 'Vitamin & Suplemen', 
    icon: '💊', 
    title: 'Bijak Konsumsi Suplemen', 
    subtitle: 'Kapan tubuh membutuhkan vitamin tambahan?', 
    tips: [
      'Utamakan pemenuhan vitamin dan mineral dari makanan alami yang lebih mudah diserap tubuh',
      'Konsultasi dengan apoteker atau dokter sebelum mengonsumsi suplemen untuk dosis yang tepat',
      'Tidak berlebihan adalah kunci: vitamin dosis tinggi justru bisa berbahaya bagi tubuh',
      'Perhatikan waktu konsumsi: vitamin larut lemak (A,D,E,K) lebih baik diminum setelah makan',
      'Hindari kombinasi suplemen yang berinteraksi: misalnya kalsium dan zat besi jangan diminum bersamaan'
    ] 
  },
  { 
    id: 'safe-skincare', 
    name: 'Skincare Aman', 
    icon: '✨', 
    title: 'Skincare Aman & Efektif', 
    subtitle: 'Pilih produk perawatan kulit yang tepat', 
    tips: [
      'Cek nomor registrasi BPOM pada kemasan untuk memastikan produk legal dan aman digunakan',
      'Lakukan patch test di belakang telinga atau lengan dalam sebelum menggunakan produk baru',
      'Sesuaikan produk dengan jenis kulit: berminyak, kering, kombinasi, atau sensitif',
      'Hindari produk yang mengklaim hasil instan karena biasanya mengandung bahan berbahaya',
      'Gunakan sunscreen SPF 30+ setiap hari sebagai perlindungan utama dari penuaan dini'
    ] 
  },
  { 
    id: 'baby-health', 
    name: 'Kesehatan Bayi', 
    icon: '👶', 
    title: 'Jaga Kesehatan Si Kecil', 
    subtitle: 'Tips perawatan bayi sehat dari apoteker', 
    tips: [
      'Berikan imunisasi lengkap tepat waktu sesuai jadwal dari Kementerian Kesehatan untuk perlindungan optimal',
      'ASI eksklusif selama 6 bulan pertama adalah nutrisi terbaik untuk tumbuh kembang bayi',
      'Jaga kebersihan dan hygiene: cuci tangan sebelum memegang bayi dan sterilkan peralatan makan',
      'Jangan berikan obat dewasa pada bayi, selalu gunakan obat khusus bayi dengan dosis sesuai berat badan',
      'Segera ke dokter jika bayi demam tinggi, tidak mau menyusu, atau menunjukkan tanda-tanda tidak normal'
    ] 
  },
  { 
    id: 'eye-health', 
    name: 'Kesehatan Mata', 
    icon: '👁️', 
    title: 'Jaga Kesehatan Mata', 
    subtitle: 'Penglihatan jernih untuk seumur hidup', 
    tips: [
      'Terapkan aturan 20-20-20: setiap 20 menit, lihat objek 20 kaki (6 meter) selama 20 detik',
      'Konsumsi makanan kaya vitamin A seperti wortel, bayam, telur, dan ikan untuk nutrisi mata',
      'Gunakan kacamata anti blue light atau filter layar saat bekerja dengan gadget dalam waktu lama',
      'Jangan mengucek mata dengan tangan kotor untuk mencegah infeksi dan iritasi',
      'Gunakan tetes mata artificial tears untuk melembabkan mata kering akibat terlalu lama menatap layar'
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
