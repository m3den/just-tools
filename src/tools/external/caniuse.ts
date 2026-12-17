import { Globe } from 'lucide-react';
import type { ExternalTool } from '../types';

export default {
  kind: 'external',
  slug: 'caniuse',
  title: 'Can I use',
  description: 'Browser support tables for modern web technologies.',
  tags: ['web'],
  keywords: ['browser', 'support', 'compatibility'],
  icon: Globe,
  url: 'https://caniuse.com',
} satisfies ExternalTool;
