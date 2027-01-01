import VietnameseReading1Game from './VietnameseReading1Game';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('vietnamese-reading-1');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="vietnamese-reading-1" />
      <VietnameseReading1Game />
      <GameSeoContent slug="vietnamese-reading-1" />
    </>
  );
}
