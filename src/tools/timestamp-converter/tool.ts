import { Clock3 } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'timestamp-converter',
  title: 'Timestamp Converter',
  description: 'Convert Unix timestamps to dates and dates back to Unix time.',
  tags: ['date'],
  keywords: ['unix', 'epoch', 'iso 8601', 'time'],
  icon: Clock3,
  component: lazy(() => import('./TimestampConverter')),
} satisfies InternalTool;
