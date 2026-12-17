import { Paintbrush } from 'lucide-react';
import type { ExternalTool } from '../types';

export default {
  kind: 'external',
  slug: 'piskel',
  title: 'Piskel',
  description: 'Create and edit pixel art sprites and animations in the browser.',
  tags: ['web'],
  keywords: ['pixel art', 'sprite', 'animation', 'gif'],
  icon: Paintbrush,
  url: 'https://www.piskelapp.com/p/create/sprite/',
} satisfies ExternalTool;
