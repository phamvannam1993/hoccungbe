'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Nghe bé nói bằng nhận dạng giọng nói CÓ SẴN của trình duyệt (Web Speech API) — không gửi
 * âm thanh tới máy chủ của mình, không dùng AI riêng. Chrome/Edge/Safari iOS 14.5+ có; trình
 * duyệt không có thì `coHoTro = false` để giao diện ẩn nút mic, bé gõ thay.
 */

type KetQuaNhanDang = { 0: { transcript: string }; isFinal: boolean; length: number };
type SuKienNhanDang = { resultIndex: number; results: ArrayLike<KetQuaNhanDang> };
type MayNhanDang = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: SuKienNhanDang) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

function layMay(): (new () => MayNhanDang) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: new () => MayNhanDang; webkitSpeechRecognition?: new () => MayNhanDang };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function useNoi(lang = 'vi-VN', lienTuc = false) {
  const [coHoTro, setCoHoTro] = useState(false);
  const [dangNghe, setDangNghe] = useState(false);
  const [chu, setChu] = useState(''); // chữ đã chốt
  const [tamThoi, setTamThoi] = useState(''); // chữ đang nhận
  const [loi, setLoi] = useState('');
  const may = useRef<MayNhanDang | null>(null);

  useEffect(() => {
    setCoHoTro(!!layMay());
    return () => may.current?.abort();
  }, []);

  const batDau = useCallback(() => {
    const May = layMay();
    if (!May) return;
    may.current?.abort();
    const m = new May();
    m.lang = lang;
    m.continuous = lienTuc;
    m.interimResults = true;
    m.maxAlternatives = 1;
    let chot = '';
    m.onresult = (e) => {
      let tam = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) chot += `${r[0].transcript} `;
        else tam += r[0].transcript;
      }
      setChu(chot.trim());
      setTamThoi(tam);
    };
    m.onerror = (e) => {
      setLoi(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Chưa cho phép dùng micro. Bố mẹ bật quyền micro cho trang này nhé.' : e.error === 'no-speech' ? 'Hổ Con chưa nghe thấy gì, con nói to hơn chút nhé.' : 'Micro gặp trục trặc, thử lại nhé.');
    };
    m.onend = () => {
      setDangNghe(false);
      setTamThoi('');
    };
    setChu('');
    setTamThoi('');
    setLoi('');
    may.current = m;
    try {
      m.start();
      setDangNghe(true);
    } catch {
      setLoi('Không mở được micro.');
    }
  }, [lang, lienTuc]);

  const dung = useCallback(() => may.current?.stop(), []);

  return { coHoTro, dangNghe, chu, tamThoi, loi, batDau, dung };
}

const SO_CHU: Record<string, number> = {
  không: 0, một: 1, mốt: 1, hai: 2, ba: 3, bốn: 4, tư: 4, năm: 5, lăm: 5, nhăm: 5, sáu: 6, bảy: 7, tám: 8, chín: 9, mười: 10,
};

/** "bằng 13 ạ" → 13; "mười ba" → 13; "hai mươi lăm" → 25; "một trăm linh năm" → 105. */
export function docSo(cau: string): number | null {
  const s = cau.toLowerCase();
  const so = s.match(/\d[\d.]*/);
  if (so) return Number(so[0].replace(/\./g, ''));
  const tu = s.split(/\s+/);
  let tong = 0;
  let hienTai = 0;
  let thay = false;
  for (let i = 0; i < tu.length; i++) {
    const w = tu[i];
    if (w === 'trăm') {
      tong += (hienTai || 1) * 100;
      hienTai = 0;
      thay = true;
    } else if (w === 'mươi' || w === 'chục') {
      hienTai = (hienTai || 1) * 10;
      thay = true;
    } else if (w === 'mười') {
      hienTai += 10;
      thay = true;
    } else if (w === 'linh' || w === 'lẻ') {
      thay = true;
    } else if (w in SO_CHU) {
      hienTai += SO_CHU[w];
      thay = true;
    }
  }
  return thay ? tong + hienTai : null;
}
