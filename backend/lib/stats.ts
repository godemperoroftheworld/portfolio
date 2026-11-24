export interface AbilityDefinition {
  value: string;
  label: string;
  abbreviation: string;
}

export const abilities: readonly AbilityDefinition[] = [
  { value: 'str', label: 'Strength', abbreviation: 'STR' },
  { value: 'dex', label: 'Dexterity', abbreviation: 'DEX' },
  { value: 'con', label: 'Constitution', abbreviation: 'CON' },
  { value: 'int', label: 'Intelligence', abbreviation: 'INT' },
  { value: 'wis', label: 'Wisdom', abbreviation: 'WIS' },
  { value: 'cha', label: 'Charisma', abbreviation: 'CHA' }
] as const;

export type AbilityKey = (typeof abilities)[number]['value'];
