import type { Metadata } from 'next';
import { KidCrumb, KidShell } from '../../components/seo/kid';
import BoMeClient from './BoMeClient';

export const metadata: Metadata = {
  title: 'Góc bố mẹ Vườn Mầm',
  description: 'Báo cáo theo 5 lĩnh vực mầm non, giới hạn thời gian chơi, lớp của bé.',
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <KidShell max="3xl">
      <KidCrumb items={[{ label: 'Vườn Mầm', href: '/vuon-mam' }, { label: 'Góc bố mẹ' }]} />
      <h1 className="kid-display mb-4 text-3xl font-black text-slate-900">Góc bố mẹ</h1>
      <BoMeClient />
    </KidShell>
  );
}
