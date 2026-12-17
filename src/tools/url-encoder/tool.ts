import { Link2 } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'url-encoder',
  title: 'URL Encode / Decode',
  description: 'Encode and decode URL components, query values, and paths.',
  tags: ['encoding', 'web'],
  keywords: ['percent encoding', 'uri', 'query string'],
  icon: Link2,
  component: lazy(() => import('./UrlEncoder')),
} satisfies InternalTool;
