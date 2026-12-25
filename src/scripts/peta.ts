// Peta Jogja di puzzle: nyalakan titik yang dipakai, lalu bus kecil menggambar rutenya.
export function petaJogja(): (urutan: string[]) => void {
  const svg = document.querySelector<SVGSVGElement>('#peta-jogja');
  if (!svg) return () => {};

  const jalur = svg.querySelector<SVGPathElement>('.rute')!;
  const bus = svg.querySelector<SVGGElement>('.bus')!;
  const titik = new Map([...svg.querySelectorAll<SVGGElement>('.titik')].map((g) => [g.dataset.tempat!, g]));
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');
  let kunci: string | undefined;
  let bingkai = 0;
  let cadangan = 0;
  let terlihat = !('IntersectionObserver' in window);

  const selesai = () => {
    cancelAnimationFrame(bingkai);
    clearTimeout(cadangan);
    bus.classList.remove('jalan');
    jalur.style.strokeDashoffset = '0';
  };

  const gambar = () => {
    selesai();
    const panjang = jalur.getAttribute('d') ? jalur.getTotalLength() : 0;
    jalur.style.strokeDasharray = panjang ? `${panjang}` : '';
    if (!panjang || tenang.matches) return;
    jalur.style.strokeDashoffset = `${panjang}`;
    if (!terlihat) return; // digambar saat peta pertama kali kelihatan

    const lama = Math.min(1800, 500 + panjang * 1.6);
    const mulai = performance.now();
    const langkah = (kini: number) => {
      const t = Math.min(1, Math.max(0, (kini - mulai) / lama));
      const maju = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const p = jalur.getPointAtLength(panjang * maju);
      bus.setAttribute('transform', `translate(${p.x} ${p.y})`);
      bus.classList.add('jalan');
      jalur.style.strokeDashoffset = `${panjang * (1 - maju)}`;
      if (t < 1) bingkai = requestAnimationFrame(langkah);
      else selesai();
    };
    bingkai = requestAnimationFrame(langkah);
    cadangan = window.setTimeout(selesai, lama + 400); // kalau animasi tertunda, rute tetap tampil
  };

  if (!terlihat) {
    const pengamat = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      pengamat.disconnect();
      terlihat = true;
      gambar();
    }, { threshold: 0.5 });
    pengamat.observe(svg);
  }

  /** `urutan` = tempat tiap kegiatan, sesuai jam. */
  return (urutan) => {
    const rute = urutan.filter((t, i) => t !== urutan[i - 1]);
    if (rute.join() === kunci) return;
    kunci = rute.join();

    const singgah = [...new Set(rute)];
    for (const [id, g] of titik) {
      const n = singgah.indexOf(id);
      g.classList.toggle('aktif', n >= 0);
      g.querySelector('.nomor text')!.textContent = n >= 0 ? String(n + 1) : '';
    }
    svg.setAttribute('aria-label', rute.length
      ? `Peta ilustrasi Jogja. Rute: ${rute.map((id) => titik.get(id)!.querySelector('.nama')!.textContent).join(', lalu ')}`
      : 'Peta ilustrasi Jogja');

    // Garis melengkung dari satu titik ke titik berikutnya; arah pulang melengkung ke sisi lain.
    const xy = rute.map((id) => [Number(titik.get(id)!.dataset.x), Number(titik.get(id)!.dataset.y)]);
    jalur.setAttribute('d', xy.slice(1).map(([x2, y2], i) => {
      const [x1, y1] = xy[i];
      const cx = (x1 + x2) / 2 - (y2 - y1) * 0.2;
      const cy = (y1 + y2) / 2 + (x2 - x1) * 0.2;
      return `${i ? '' : `M${x1} ${y1} `}Q${cx} ${cy} ${x2} ${y2}`;
    }).join(' '));
    gambar();
  };
}
