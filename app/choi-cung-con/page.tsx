import type { Metadata } from 'next';
import ChoiCungConClient from './ChoiCungConClient';

export const metadata: Metadata = {
  title: '5 phút chơi cùng con',
  description: 'Kịch bản trò chơi 5 phút cho bố mẹ chơi cùng con tối nay, chọn theo bài con đang học.',
  alternates: { canonical: '/choi-cung-con' },
};

export default function Page() {
  return <ChoiCungConClient />;
}
