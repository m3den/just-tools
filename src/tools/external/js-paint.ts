import { PaintBucket } from 'lucide-react';
import type { ExternalTool } from '../types';

export default {
  kind: 'external',
  slug: 'js-paint',
  title: 'JS Paint',
  description: 'A browser recreation of classic MS Paint with drawing tools and animations.',
  tags: ['web'],
  keywords: ['mspaint', 'drawing', 'paint', 'gif'],
  icon: PaintBucket,
  url: 'https://paint.js.org/',
} satisfies ExternalTool;
