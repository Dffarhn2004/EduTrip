# Website EduTrip

Landing page EduTrip (PT Inovasi Multikarya Nusantara). Dibuat dengan Astro dan TypeScript. Hasilnya halaman statis, jadi cepat dibuka dan tidak memerlukan server atau database.

## Isi dulu sebelum tayang

Buka `src/data/situs.ts`, lalu isi bagian `KONTAK`:

```ts
whatsapp: '6281234567890', // angka saja, diawali 62
email: 'halo@domainanda.id',
```

Selama nomor WhatsApp dan email kosong, formulir menampilkan pesan bahwa ia belum aktif.

### Menyimpan isian formulir (boleh dilewati)

Tanpa ini, Anda hanya menerima pesan kalau pengunjung menekan kirim di WhatsApp. Supaya setiap isian juga tercatat:

1. Buat Google Sheet baru, lalu buka **Ekstensi > Apps Script**.
2. Ganti isinya dengan isi berkas `petunjuk/catatan-google-sheet.gs`, lalu simpan.
3. Pilih **Deploy > New deployment > Web app**. Isi **Execute as: Me** dan **Who has access: Anyone**, lalu Deploy.
4. Salin alamat yang berakhiran `/exec` ke `catatan` di `src/data/situs.ts`.
5. Coba isi formulir sekali dan pastikan barisnya muncul di Google Sheet.

Keterangan penggunaan data di bawah tombol formulir berubah sendiri. Jangan bagikan Google Sheet itu ke umum karena berisi nama dan nomor orang.

## Menjalankan di laptop

Perlu Node.js 22.23.4 atau lebih baru.

```powershell
npm install
npm run dev
```

Buka http://localhost:4321. Untuk memeriksa hasil akhir: `npm run build`, lalu `npm run preview`.

## Mengunggah ke Vercel

Paket gratis Vercel (Hobby) hanya untuk pemakaian pribadi atau non-komersial menurut [ketentuannya](https://vercel.com/legal/terms). Website perusahaan perlu paket Pro.

### Cara 1: dari laptop

```powershell
npx vercel --prod
```

Masuk ke akun Vercel saat diminta, lalu terima pilihan yang ditawarkan. Vercel mengenali Astro sendiri. Alamat website muncul di akhir. Ulangi perintah yang sama setiap kali ada perubahan.

### Cara 2: lewat GitHub

1. Simpan folder ini sebagai repository di GitHub.
2. Di vercel.com pilih **Add New > Project**, lalu pilih repository tersebut.
3. Tekan **Deploy**. Setelah itu setiap perubahan di GitHub tayang otomatis.

### Domain sendiri

Setelah domain dipasang di Vercel, tambahkan Environment Variable `SITE_URL`, misalnya `https://domainanda.id`, lalu deploy ulang. Alamat ini dipakai untuk Google dan pratinjau tautan.

## Mengubah isi

| Yang diubah | Tempatnya |
| --- | --- |
| Kontak, menu, daftar, kepingan puzzle, titik peta, langkah, tanya jawab | `src/data/situs.ts` |
| Judul dan kalimat tiap bagian | `src/components/` |
| Warna, huruf, ukuran | `src/styles/global.css` |
| Foto | `src/assets/foto/` (ganti dengan nama berkas yang sama) |
| Gambar saat tautan dibagikan | `public/og.jpg` (1200 x 630) |
| Pesan WhatsApp dari formulir | `src/scripts/formulir.ts` |

Foto diperkecil otomatis saat build. Cukup taruh foto asli selebar sekitar 2000 piksel.

## Sumber foto

Semua foto sementara berasal dari Unsplash (gratis, boleh untuk usaha). Sebaiknya diganti dengan foto kegiatan EduTrip sendiri.

- baca: https://unsplash.com/photos/RwZzAcRmbbI
- batik: https://unsplash.com/photos/vUc03gxjEY4
- gazebo: https://unsplash.com/photos/_y4FqRhxkR8
- kampus: https://unsplash.com/photos/RWaTq0P3dLM
- prambanan: https://unsplash.com/photos/_QTeGT478_8
- tangan: https://unsplash.com/photos/3m6zcF6pHOo
- tugu: https://unsplash.com/photos/IW7NPmBTaqc
- wisuda: https://unsplash.com/photos/kXCrTG_Ap_Q

## Kredit

Prinsip desain mengikuti [unslop](https://github.com/heydamir/unslop) oleh Damir Sokolovsky (CC BY 4.0). Huruf: Merriweather dan Plus Jakarta Sans (SIL Open Font License).
