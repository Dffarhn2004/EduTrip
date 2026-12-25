// Puzzle "Susun perjalanan": ketuk untuk memasang atau melepas, atau seret dengan mouse.
// Hasil susunan ditulis ke formulir supaya ikut terkirim.
import { petaJogja } from './peta';

const akar = document.querySelector<HTMLElement>('#puzzle');

if (akar) {
  const lubang = [...akar.querySelectorAll<HTMLElement>('.lubang')];
  const keping = [...akar.querySelectorAll<HTMLButtonElement>('.keping')];
  const rumah = [...akar.querySelectorAll<HTMLElement>('[data-rumah]')];
  const kabar = akar.querySelector<HTMLElement>('#kabar-puzzle')!;
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');
  const isi = (l: HTMLElement) => l.querySelector<HTMLButtonElement>('.keping');
  const rumahnya = (k: HTMLElement) => rumah.find((r) => r.dataset.rumah === k.dataset.id)!;
  const peta = petaJogja();
  let tujuan: HTMLElement | undefined;

  const tulisRencana = () => {
    const rencana = lubang.filter(isi).map((l) => `${l.dataset.jam} ${isi(l)!.dataset.id}`).join(', ');
    document.querySelector<HTMLInputElement>('#rencana')!.value = rencana;
    document.querySelector<HTMLElement>('#rencana-teks')!.textContent = rencana;
    document.querySelector<HTMLElement>('#rencana-baris')!.hidden = !rencana;
  };

  const segarkan = () => {
    for (const l of lubang) l.classList.toggle('terisi', !!isi(l));
    if (!tujuan || isi(tujuan)) tujuan = lubang.find((l) => !isi(l));
    for (const l of lubang) l.classList.toggle('tujuan', l === tujuan);
    peta(lubang.filter(isi).map((l) => isi(l)!.dataset.tempat!));
  };

  /** Pindahkan kepingan, lalu gerakkan dari tempat lama ke tempat baru. */
  const pindah = (k: HTMLElement, ke: HTMLElement) => {
    const dari = k.getBoundingClientRect();
    k.style.transform = '';
    ke.append(k);
    segarkan();
    const kini = k.getBoundingClientRect();
    if (!tenang.matches) {
      k.animate?.([{ transform: `translate(${dari.x - kini.x}px, ${dari.y - kini.y}px)` }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
  };

  const pasang = (k: HTMLElement, l: HTMLElement) => {
    const asal = k.closest<HTMLElement>('.lubang');
    const lama = isi(l);
    if (lama && lama !== k) pindah(lama, asal ?? rumahnya(lama));
    pindah(k, l);
    kabar.textContent = `${k.dataset.id} dipasang di jam ${l.dataset.jam}`;
    tulisRencana();
  };
  const lepas = (k: HTMLElement) => {
    pindah(k, rumahnya(k));
    kabar.textContent = `${k.dataset.id} dilepas`;
    tulisRencana();
  };

  for (const l of lubang) l.querySelector('.tempat')!.addEventListener('click', () => { tujuan = l; segarkan(); });

  let baruDiseret = false;
  for (const k of keping) {
    k.addEventListener('click', () => {
      if (baruDiseret) return;
      if (k.closest('.lubang')) lepas(k);
      else if (tujuan) pasang(k, tujuan);
      else kabar.textContent = 'Jadwal penuh, lepas satu kepingan dulu';
      k.focus({ preventScroll: true });
    });

    // Seret hanya untuk mouse dan pena; di layar sentuh menggeser tetap berarti menggulir halaman.
    k.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      const { clientX: x0, clientY: y0 } = e;
      let seret = false;
      let sasaran: HTMLElement | undefined;
      const gerak = (m: PointerEvent) => {
        const dx = m.clientX - x0;
        const dy = m.clientY - y0;
        if (!seret && Math.hypot(dx, dy) < 6) return;
        seret = true;
        k.classList.add('seret');
        k.style.transform = `translate(${dx}px, ${dy}px)`;
        sasaran = lubang.find((l) => {
          const r = l.parentElement!.getBoundingClientRect();
          return m.clientX > r.left && m.clientX < r.right && m.clientY > r.top - 6 && m.clientY < r.bottom + 6;
        });
        for (const l of lubang) l.classList.toggle('sasaran', l === sasaran && !l.contains(k));
      };
      const selesai = (m: PointerEvent) => {
        removeEventListener('pointermove', gerak);
        removeEventListener('pointerup', selesai);
        removeEventListener('pointercancel', selesai);
        for (const l of lubang) l.classList.remove('sasaran');
        k.classList.remove('seret');
        if (!seret) return;
        baruDiseret = true;
        setTimeout(() => { baruDiseret = false; });
        const batal = m.type === 'pointercancel';
        if (!batal && sasaran && !sasaran.contains(k)) pasang(k, sasaran);
        else if (!batal && !sasaran && k.closest('.lubang')) lepas(k);
        else pindah(k, k.parentElement!);
      };
      addEventListener('pointermove', gerak);
      addEventListener('pointerup', selesai);
      addEventListener('pointercancel', selesai);
    });
  }

  document.querySelector('#pakai-rencana')?.addEventListener('click', tulisRencana);
  segarkan();
}
