import { Regex } from 'lucide-react';
import type { ExternalTool } from '../types';

export default {
  kind: 'external',
  slug: 'regex101',
  title: 'Regex101',
  description: 'Build and debug regular expressions with live match explanations.',
  tags: ['regex', 'web'],
  keywords: ['regexp', 'debug', 'explain'],
  icon: Regex,
  url: 'https://regex101.com',
} satisfies ExternalTool;
