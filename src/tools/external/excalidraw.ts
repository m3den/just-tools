import { PenTool } from 'lucide-react';
import type { ExternalTool } from '../types';

export default {
  kind: 'external',
  slug: 'excalidraw',
  title: 'Excalidraw',
  description: 'Sketch hand-drawn diagrams and whiteboards in the browser.',
  tags: ['web'],
  keywords: ['whiteboard', 'diagram', 'sketch', 'drawing'],
  icon: PenTool,
  url: 'https://excalidraw.com/',
} satisfies ExternalTool;
