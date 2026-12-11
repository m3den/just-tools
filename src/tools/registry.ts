import {
  Binary,
  Braces,
  Clock3,
  FileDiff,
  Fingerprint,
  Globe,
  Link2,
  Regex,
  ShieldCheck,
} from 'lucide-react';
import { lazy } from 'react';
import type { Tool } from './types';

const JsonFormatter = lazy(() => import('./json-formatter/JsonFormatter'));
const Base64Tool = lazy(() => import('./base64/Base64Tool'));
const UrlEncoder = lazy(() => import('./url-encoder/UrlEncoder'));
const UuidGenerator = lazy(() => import('./uuid/UuidGenerator'));
const HashGenerator = lazy(() => import('./hash/HashGenerator'));
const TimestampConverter = lazy(() => import('./timestamp/TimestampConverter'));
const RegexTester = lazy(() => import('./regex/RegexTester'));
const DiffTool = lazy(() => import('./diff/DiffTool'));

export const tools: Tool[] = [
  {
    kind: 'internal',
    slug: 'json-formatter',
    title: 'JSON Formatter',
    description: 'Format, validate, and minify JSON without sending it anywhere.',
    tags: ['json', 'text'],
    keywords: ['pretty print', 'beautify', 'validate', 'minify'],
    icon: Braces,
    component: JsonFormatter,
  },
  {
    kind: 'internal',
    slug: 'base64',
    title: 'Base64 Encode / Decode',
    description: 'Encode text to Base64 or decode a Base64 string with UTF-8 support.',
    tags: ['encoding', 'text'],
    keywords: ['btoa', 'atob', 'utf-8'],
    icon: Binary,
    component: Base64Tool,
  },
  {
    kind: 'internal',
    slug: 'url-encoder',
    title: 'URL Encode / Decode',
    description: 'Encode and decode URL components, query values, and paths.',
    tags: ['encoding', 'web'],
    keywords: ['percent encoding', 'uri', 'query string'],
    icon: Link2,
    component: UrlEncoder,
  },
  {
    kind: 'internal',
    slug: 'uuid-generator',
    title: 'UUID Generator',
    description: 'Generate one or many random UUID v4 values using the Web Crypto API.',
    tags: ['generator', 'web'],
    keywords: ['guid', 'v4', 'random id'],
    icon: Fingerprint,
    component: UuidGenerator,
  },
  {
    kind: 'internal',
    slug: 'hash-generator',
    title: 'Hash Generator',
    description: 'Create SHA-1, SHA-256, SHA-384, and SHA-512 digests from text.',
    tags: ['security', 'encoding'],
    keywords: ['sha256', 'checksum', 'digest', 'crypto'],
    icon: ShieldCheck,
    component: HashGenerator,
  },
  {
    kind: 'internal',
    slug: 'timestamp-converter',
    title: 'Timestamp Converter',
    description: 'Convert Unix timestamps to dates and dates back to Unix time.',
    tags: ['date'],
    keywords: ['unix', 'epoch', 'iso 8601', 'time'],
    icon: Clock3,
    component: TimestampConverter,
  },
  {
    kind: 'internal',
    slug: 'regex-tester',
    title: 'Regex Tester',
    description: 'Test a regular expression against text and inspect matches and groups.',
    tags: ['regex', 'text'],
    keywords: ['regexp', 'pattern', 'match', 'capture group'],
    icon: Regex,
    component: RegexTester,
  },
  {
    kind: 'internal',
    slug: 'diff',
    title: 'Text Diff',
    description: 'Compare two blocks of text and see added, removed, and unchanged lines.',
    tags: ['diff', 'text'],
    keywords: ['compare', 'changes', 'line diff'],
    icon: FileDiff,
    component: DiffTool,
  },
  {
    kind: 'external',
    slug: 'regex101',
    title: 'Regex101',
    description: 'Build and debug regular expressions with live match explanations.',
    tags: ['regex', 'web'],
    keywords: ['regexp', 'debug', 'explain'],
    icon: Regex,
    url: 'https://regex101.com',
  },
  {
    kind: 'external',
    slug: 'caniuse',
    title: 'Can I use',
    description: 'Browser support tables for modern web technologies.',
    tags: ['web'],
    keywords: ['browser', 'support', 'compatibility'],
    icon: Globe,
    url: 'https://caniuse.com',
  },
];

export function getToolBySlug(slug: string | undefined): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export const internalTools = tools.filter(
  (tool): tool is Extract<Tool, { kind: 'internal' }> => tool.kind === 'internal',
);
