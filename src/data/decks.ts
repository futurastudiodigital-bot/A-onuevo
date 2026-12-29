import { getProfileById, MAZO_A_PROFILES, TOTAL_PROFILES, type DeckId, type ProfileCardData } from './mazoA';
import { getMazoBProfileById, MAZO_B_PROFILES } from './mazoB';

export { TOTAL_PROFILES, type DeckId, type ProfileCardData };

export interface DeckMeta {
  id: DeckId;
  label: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  sectionTitle: string;
  itemWordSingular: string;
  itemWordPlural: string;
  accentHex: string;
}

export const DECK_META: Record<DeckId, DeckMeta> = {
  A: {
    id: 'A',
    label: 'Mazo A',
    shortLabel: 'A · Actitud',
    subtitle: 'Actitud y misiones físicas',
    description: 'Gestos, actuaciones y travesuras sutiles para hacer durante la cena sin delatarte.',
    sectionTitle: 'Tus 5 misiones secretas',
    itemWordSingular: 'misión',
    itemWordPlural: 'misiones',
    accentHex: '#d4af37',
  },
  B: {
    id: 'B',
    label: 'Mazo B',
    shortLabel: 'B · Palabras',
    subtitle: 'Palabras raras y sofisticadas',
    description: 'Colá 5 palabras elegantes o insólitas en charlas reales de la noche sin que sospechen.',
    sectionTitle: 'Tus 5 palabras secretas',
    itemWordSingular: 'palabra',
    itemWordPlural: 'palabras',
    accentHex: '#78b4d6',
  },
};

export function getDeckProfiles(deckId: DeckId): ProfileCardData[] {
  return deckId === 'A' ? MAZO_A_PROFILES : MAZO_B_PROFILES;
}

export function getDeckProfileById(deckId: DeckId, id: number): ProfileCardData | undefined {
  return deckId === 'A' ? getProfileById(id) : getMazoBProfileById(id);
}
