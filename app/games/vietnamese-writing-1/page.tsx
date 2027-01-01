import VietnameseWriting1Game from './VietnameseWriting1Game';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('vietnamese-writing-1');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="vietnamese-writing-1" />
      <VietnameseWriting1Game />
      <GameSeoContent slug="vietnamese-writing-1" />
    </>
  );
}
