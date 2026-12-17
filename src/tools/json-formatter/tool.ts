import { Braces } from 'lucide-react';
import { lazy } from 'react';
import type { InternalTool } from '../types';

export default {
  kind: 'internal',
  slug: 'json-formatter',
  title: 'JSON Formatter',
  description: 'Format, validate, and minify JSON without sending it anywhere.',
  tags: ['json', 'text'],
  keywords: ['pretty print', 'beautify', 'validate', 'minify'],
  icon: Braces,
  component: lazy(() => import('./JsonFormatter')),
} satisfies InternalTool;
