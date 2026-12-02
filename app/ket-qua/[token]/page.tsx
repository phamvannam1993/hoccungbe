import type { Metadata } from 'next';
import KetQuaClient from './KetQuaClient';

export const metadata: Metadata = {
  title: 'Kết quả ôn bài',
  description: 'Kết quả ôn bài ở nhà của bé trên Bé Hay Học.',
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <KetQuaClient token={token} />;
}
