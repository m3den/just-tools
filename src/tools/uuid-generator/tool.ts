import { Fingerprint } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'uuid-generator',
  title: 'UUID Generator',
  description: 'Generate one or many random UUID v4 values using the Web Crypto API.',
  tags: ['generator', 'web'],
  keywords: ['guid', 'v4', 'random id'],
  icon: Fingerprint,
  component: lazy(() => import('./UuidGenerator')),
} satisfies InternalTool;
