// Formulir konsultasi: periksa isian, lalu siapkan pesan WhatsApp (atau email bila WhatsApp belum diisi).
// Pengunjung sendiri yang menekan kirim. Isian hanya disimpan kalau KONTAK.catatan diisi di situs.ts.
const form = document.querySelector<HTMLFormElement>('#form-konsultasi');

if (form) {
  form.noValidate = true;
  const bagian = form.closest<HTMLElement>('section')!;
  const siap = document.querySelector<HTMLElement>('#form-siap')!;
  const kabar = document.querySelector<HTMLElement>('#kabar-form')!;
  const bukaLagi = document.querySelector<HTMLAnchorElement>('#buka-lagi')!;
  const isian = [...form.querySelectorAll<HTMLInputElement>('.isian input')];
  const pilihan = [...form.querySelectorAll<HTMLInputElement>('input[name="peran"]')];

  // Judul, label, dan isian mengikuti peran: sekolah atau perguruan tinggi.
  const samakanPeran = () => { bagian.dataset.peran = pilihan.find((r) => r.checked)?.value ?? 'sekolah'; };
  for (const r of pilihan) r.addEventListener('change', samakanPeran);
  window.addEventListener('pageshow', samakanPeran);
  samakanPeran();

  // Tombol di bagian sekolah atau kampus langsung memilih peran yang sesuai.
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-peran]')) {
    a.addEventListener('click', () => {
      for (const r of pilihan) r.checked = r.value === a.dataset.peran;
      samakanPeran();
    });
  }

  const periksa = (el: HTMLInputElement) => {
    const terlihat = el.offsetParent !== null;
    const benar = !terlihat || (el.checkValidity() && (!el.required || el.value.trim() !== ''));
    el.setAttribute('aria-invalid', String(!benar));
    document.getElementById(`e-${el.id}`)!.textContent = benar ? '' : (el.dataset.pesan ?? '');
    return benar;
  };
  for (const el of isian) el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') periksa(el); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    kabar.textContent = '';
    const salah = isian.filter((el) => !periksa(el));
    if (salah.length) { salah[0].focus(); return; }

    const d = new FormData(form);
    const ambil = (k: string) => String(d.get(k) ?? '').trim();
    const kampus = ambil('peran') === 'kampus';
    const data = {
      peran: kampus ? 'Perguruan tinggi' : 'Sekolah',
      instansi: ambil('instansi'),
      nama: ambil('nama'),
      telepon: ambil('telepon'),
      jumlah: kampus ? '' : ambil('jumlah'),
      bulan: kampus ? '' : ambil('bulan'),
      rencana: kampus ? '' : ambil('rencana'),
    };
    const pesan = [
      kampus ? 'Halo EduTrip, kami ingin membahas kemitraan.' : 'Halo EduTrip, kami ingin konsultasi study tour ke Jogja.',
      '',
      `${data.peran}: ${data.instansi}`,
      `Nama: ${data.nama}`,
      `WhatsApp: ${data.telepon}`,
      ...(kampus ? [] : [`Jumlah siswa: ${data.jumlah || 'belum tahu'}`, `Rencana bulan: ${data.bulan || 'belum tahu'}`]),
      ...(data.rencana ? [`Kegiatan: ${data.rencana}`] : []),
    ].join('\n');

    const { whatsapp, email, catatan } = form.dataset;
    if (!whatsapp && !email) {
      kabar.textContent = 'Formulir belum aktif karena nomor WhatsApp EduTrip belum diisi.';
      return;
    }

    // Gagal menyimpan catatan tidak boleh menghalangi pengunjung mengirim pesan.
    if (catatan) fetch(catatan, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify(data) }).catch(() => {});

    if (whatsapp) {
      bukaLagi.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(pesan)}`;
      window.open(bukaLagi.href, '_blank', 'noopener');
    } else {
      bukaLagi.href = `mailto:${email}?subject=${encodeURIComponent('Konsultasi EduTrip')}&body=${encodeURIComponent(pesan.replaceAll('\n', '\r\n'))}`;
      bukaLagi.removeAttribute('target');
      bukaLagi.click();
    }
    form.hidden = true;
    siap.hidden = false;
    siap.focus();
  });

  document.querySelector('#ubah-data')?.addEventListener('click', () => {
    siap.hidden = true;
    form.hidden = false;
    isian[0].focus();
  });
}
