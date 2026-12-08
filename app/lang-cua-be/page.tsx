import type { Metadata } from 'next';
import LangCuaBeClient from './LangCuaBeClient';

export const metadata: Metadata = {
  title: 'Làng của bé',
  description: 'Làng lớn lên theo từng bài bé học, cùng quà thật bố mẹ hứa khi đủ sao.',
  alternates: { canonical: '/lang-cua-be' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LangCuaBeClient />;
}
