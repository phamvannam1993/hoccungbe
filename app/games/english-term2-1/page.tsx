import EnglishTerm2Game from './EnglishTerm2Game';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('english-term2-1');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="english-term2-1" />
      <EnglishTerm2Game />
      <GameSeoContent slug="english-term2-1" />
    </>
  );
}
