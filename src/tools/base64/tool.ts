import { Binary } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'base64',
  title: 'Base64 Encode / Decode',
  description: 'Encode text to Base64 or decode a Base64 string with UTF-8 support.',
  tags: ['encoding', 'text'],
  keywords: ['btoa', 'atob', 'utf-8'],
  icon: Binary,
  component: lazy(() => import('./Base64Tool')),
} satisfies InternalTool;
