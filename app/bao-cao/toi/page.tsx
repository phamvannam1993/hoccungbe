import type { Metadata } from 'next';
import BaoCaoToiClient from './BaoCaoToiClient';

export const metadata: Metadata = {
  title: 'Báo cáo tối',
  description: 'Hôm nay con học gì, đúng bao nhiêu, cần ôn gì và một việc bố mẹ làm tối nay.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <BaoCaoToiClient />;
}
