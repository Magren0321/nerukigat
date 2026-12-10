import { CollectionPage } from '@/components/collection/CollectionPage';
import { gameRecords } from '@/data/collections/games';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Game | Magren's Blog",
  description: '即使引导早已破碎，也请您当上艾尔登之王。《艾尔登法环》',
};

export default function GamesPage() {
  return (
    <CollectionPage
      kind="games"
      label="Games"
      title="游戏"
      intro="即使引导早已破碎，也请您当上艾尔登之王。"
      source="《艾尔登法环》"
      records={gameRecords}
    />
  );
}
