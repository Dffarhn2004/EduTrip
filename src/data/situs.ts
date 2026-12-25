import type { NamaIkon } from './ikon';

/**
 * PENGATURAN YANG PERLU DIISI
 * Selama WhatsApp dan email kosong, formulir memberi tahu pengunjung bahwa ia belum aktif,
 * dan kontak tidak ditampilkan di bagian bawah halaman.
 */
export const KONTAK = {
  /** Angka saja, diawali 62. Contoh: '6281234567890' */
  whatsapp: '',
  /** Contoh: 'halo@domainanda.id' */
  email: '',
  /**
   * Boleh kosong. Kalau diisi alamat Google Apps Script, setiap isian formulir juga tersimpan
   * di Google Sheet Anda, termasuk saat pengunjung batal menekan kirim. Cara membuatnya ada di README.
   */
  catatan: '',
  kota: 'Yogyakarta',
};

export const SITUS = {
  nama: 'EduTrip',
  perusahaan: 'PT Inovasi Multikarya Nusantara',
  judul: 'EduTrip | Study tour SMA ke Jogja untuk mengenal kampus',
  deskripsi:
    'Study tour ke Jogja untuk siswa SMA: mengenal kampus, belajar dengan mencoba, dan memahami jalur masuk perguruan tinggi. Konsultasi tanpa biaya.',
};

export const MENU = [
  { teks: 'Program', ke: '#program' },
  { teks: 'Sekolah', ke: '#sekolah' },
  { teks: 'Kampus', ke: '#kampus' },
  { teks: 'Susun perjalanan', ke: '#susun' },
  { teks: 'Cara kerja', ke: '#cara-kerja' },
  { teks: 'Tanya jawab', ke: '#tanya-jawab' },
];

export const JALUR_MASUK = ['Seleksi nilai rapor', 'Biaya pendaftaran', 'Info beasiswa'];
export const SYARAT = 'Mengikuti ketentuan setiap kampus';

export const UNTUK_SEKOLAH = [
  'Siswa mengenal jurusan sesuai minatnya',
  'Info masuk kampus sejak SMA',
  'Program mengikuti kebutuhan sekolah',
];

/** Kosongkan (jadi '') setelah EduTrip punya kampus mitra; ajakannya hilang sendiri. */
export const AJAKAN_KAMPUS = 'Jadilah kampus mitra pertama EduTrip';

export const UNTUK_KAMPUS = [
  'Dikenalkan ke SMA di Pulau Jawa',
  'Siswa datang dan mencoba langsung',
  'Info penerimaan disampaikan langsung',
];

/** Titik di peta ilustrasi (bidang 480 x 420, utara di atas). */
export type Tempat = 'kampus' | 'malioboro' | 'prambanan' | 'batik' | 'industri';
export const TEMPAT: Record<Tempat, { nama: string; ikon: NamaIkon; x: number; y: number; samping?: boolean }> = {
  kampus: { nama: 'Kampus', ikon: 'kampus', x: 250, y: 130, samping: true },
  malioboro: { nama: 'Malioboro', ikon: 'tugu', x: 194, y: 242 },
  prambanan: { nama: 'Prambanan', ikon: 'candi', x: 398, y: 196 },
  batik: { nama: 'Batik tulis', ikon: 'kawung', x: 282, y: 318 },
  industri: { nama: 'Industri', ikon: 'praktik', x: 86, y: 272 },
};

/** Puzzle "Susun perjalanan". `awal` = jam tempat kepingan sudah terpasang saat halaman dibuka. */
export const JAM = ['08.00', '10.00', '13.00', '15.30', '19.00'];
export const KEPING: { nama: string; ikon: NamaIkon; jenis: 'kampus' | 'praktik' | 'jogja'; tempat: Tempat; awal?: string }[] = [
  { nama: 'Tur kampus', ikon: 'kampus', jenis: 'kampus', tempat: 'kampus', awal: '08.00' },
  { nama: 'Kenal jurusan', ikon: 'toga', jenis: 'kampus', tempat: 'kampus' },
  { nama: 'Info jalur masuk', ikon: 'jalur', jenis: 'kampus', tempat: 'kampus' },
  { nama: 'Workshop teknologi', ikon: 'praktik', jenis: 'praktik', tempat: 'kampus', awal: '13.00' },
  { nama: 'Kunjungan industri', ikon: 'bus', jenis: 'praktik', tempat: 'industri' },
  { nama: 'Malioboro', ikon: 'tugu', jenis: 'jogja', tempat: 'malioboro', awal: '19.00' },
  { nama: 'Prambanan', ikon: 'candi', jenis: 'jogja', tempat: 'prambanan' },
  { nama: 'Batik tulis', ikon: 'kawung', jenis: 'jogja', tempat: 'batik' },
];

export const LANGKAH: { ikon: NamaIkon; judul: string; isi: string }[] = [
  { ikon: 'konsultasi', judul: 'Konsultasi', isi: 'Ceritakan kebutuhan Anda' },
  { ikon: 'rancangan', judul: 'Rancangan', isi: 'Kami susun kegiatan dan biayanya' },
  { ikon: 'bus', judul: 'Kunjungan', isi: 'Siswa datang ke kampus dan Jogja' },
  { ikon: 'toga', judul: 'Tindak lanjut', isi: 'Siswa menerima info jalur masuk' },
];

export const TANYA = [
  { tanya: 'Bisa disesuaikan?', jawab: 'Bisa, dari kampus tujuan sampai jadwalnya.' },
  { tanya: 'Berapa biayanya?', jawab: 'Tergantung jumlah siswa, lama perjalanan, dan kegiatan.' },
  { tanya: 'Apakah siswa pasti diterima di kampus?', jawab: 'Tidak ada jaminan. Penerimaan mengikuti ketentuan setiap kampus.' },
];

export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
