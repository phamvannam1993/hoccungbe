import type { Metadata } from 'next';
import { KidCrumb, KidShell } from '../../components/seo/kid';
import ThoiQuenClient from './ThoiQuenClient';

export const metadata: Metadata = {
  title: 'Thẻ thói quen bé ngoan',
  description: 'Mỗi tối bố mẹ cùng bé tick việc tốt trong ngày: đánh răng, rửa tay, cất đồ chơi… Đủ 5 ngày một tuần được sticker.',
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <KidShell max="3xl">
      <KidCrumb items={[{ label: 'Vườn Mầm', href: '/vuon-mam' }, { label: 'Thẻ thói quen' }]} />
      <h1 className="kid-display mb-4 text-3xl font-black text-slate-900">Thẻ thói quen bé ngoan</h1>
      <ThoiQuenClient />
    </KidShell>
  );
}
