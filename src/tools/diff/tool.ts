import { FileDiff } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'diff',
  title: 'Text Diff',
  description: 'Compare two blocks of text and see added, removed, and unchanged lines.',
  tags: ['diff', 'text'],
  keywords: ['compare', 'changes', 'line diff'],
  icon: FileDiff,
  component: lazy(() => import('./DiffTool')),
} satisfies InternalTool;
