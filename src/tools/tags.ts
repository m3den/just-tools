export const TAGS = [
  { id: 'json', label: 'JSON', aliases: ['json', 'json5'] },
  { id: 'text', label: 'Text', aliases: ['string', 'strings', 'plain text'] },
  {
    id: 'encoding',
    label: 'Encoding',
    aliases: ['encode', 'decode', 'base64', 'url encoding'],
  },
  { id: 'web', label: 'Web', aliases: ['url', 'browser', 'http', 'website'] },
  { id: 'generator', label: 'Generator', aliases: ['generate', 'random', 'id'] },
  { id: 'security', label: 'Security', aliases: ['hash', 'crypto', 'checksum', 'digest'] },
  {
    id: 'date',
    label: 'Date & time',
    aliases: ['date', 'time', 'timestamp', 'unix', 'epoch'],
  },
  { id: 'regex', label: 'Regex', aliases: ['regexp', 'regular expression', 'pattern'] },
  { id: 'diff', label: 'Diff', aliases: ['compare', 'changes', 'difference'] },
] as const;

export type TagId = (typeof TAGS)[number]['id'];

export const TAG_IDS = TAGS.map((tag) => tag.id) as TagId[];

export const TAG_BY_ID = Object.fromEntries(TAGS.map((tag) => [tag.id, tag])) as Record<
  TagId,
  (typeof TAGS)[number]
>;

export function isTagId(value: string | null | undefined): value is TagId {
  return value !== null && value !== undefined && TAGS.some((tag) => tag.id === value);
}
