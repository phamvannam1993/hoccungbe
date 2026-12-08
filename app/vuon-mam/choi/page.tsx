import type { Metadata } from 'next';
import { KidShell } from '../../components/seo/kid';
import ChoiClient from './ChoiClient';

export const metadata: Metadata = {
  title: 'Chơi cùng Vườn Mầm',
  description: 'Một trò ngắn của Vườn Mầm cho bé mẫu giáo: nghe và chạm, đếm vào giỏ hoặc tô nét.',
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <KidShell max="3xl">
      <ChoiClient />
    </KidShell>
  );
}
