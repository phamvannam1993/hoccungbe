import AddSub100Game from './AddSub100Game';
import GameStructuredData from '../../components/edu/GameStructuredData';
import GameSeoContent from '../../components/edu/GameSeoContent';
import { gameSeoMeta } from '../../components/edu/gameMeta';

export const metadata = gameSeoMeta('add-sub-100');

export default function Page() {
  return (
    <>
      <GameStructuredData slug="add-sub-100" />
      <AddSub100Game />
      <GameSeoContent slug="add-sub-100" />
    </>
  );
}
