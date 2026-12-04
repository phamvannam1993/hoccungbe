import type { Metadata } from 'next';
import { KidCrumb, KidShell } from '../../components/seo/kid';
import StickerClient from './StickerClient';

export const metadata: Metadata = {
  title: 'Sổ sticker Vườn Mầm',
  description: 'Sticker bé nhận được sau mỗi trò Vườn Mầm.',
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <KidShell max="3xl">
      <KidCrumb items={[{ label: 'Vườn Mầm', href: '/vuon-mam' }, { label: 'Sổ sticker' }]} />
      <h1 className="kid-display mb-4 text-3xl font-black text-slate-900">Sổ sticker</h1>
      <StickerClient />
    </KidShell>
  );
}
