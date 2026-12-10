export type CollectionKind = 'games' | 'films' | 'books';
export type CollectionStatus = 'done' | 'active' | 'planned';

export interface CollectionRecord {
  title: string;
  time?: string;
  status?: CollectionStatus;
  meta?: string;
  note?: string;
}

export type GameCollectionRecord = Omit<CollectionRecord, 'status'>;
