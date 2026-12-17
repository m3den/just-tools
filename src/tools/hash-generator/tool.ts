import { ShieldCheck } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'hash-generator',
  title: 'Hash Generator',
  description: 'Create SHA-1, SHA-256, SHA-384, and SHA-512 digests from text.',
  tags: ['security', 'encoding'],
  keywords: ['sha256', 'checksum', 'digest', 'crypto'],
  icon: ShieldCheck,
  component: lazy(() => import('./HashGenerator')),
} satisfies InternalTool;
