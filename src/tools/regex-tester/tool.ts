import { Regex } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'regex-tester',
  title: 'Regex Tester',
  description: 'Test a regular expression against text and inspect matches and groups.',
  tags: ['regex', 'text'],
  keywords: ['regexp', 'pattern', 'match', 'capture group'],
  icon: Regex,
  component: lazy(() => import('./RegexTester')),
} satisfies InternalTool;
