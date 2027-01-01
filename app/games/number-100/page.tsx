import Number100Game from './Number100Game';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('number-100');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="number-100" />
      <Number100Game />
      <GameSeoContent slug="number-100" />
    </>
  );
}
